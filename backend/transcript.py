
import sys
import json
import re
from youtube_transcript_api import YouTubeTranscriptApi

sys.stdout.reconfigure(encoding="utf-8")

def get_video_id(url):
    patterns = [
        r"(?:youtube\.com/watch\?v=)([a-zA-Z0-9_-]{11})",
        r"(?:youtu\.be/)([a-zA-Z0-9_-]{11})",
        r"(?:youtube\.com/embed/)([a-zA-Z0-9_-]{11})",
        r"(?:youtube\.com/shorts/)([a-zA-Z0-9_-]{11})"
    ]

    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)

    return None


def extract_transcript(url):
    video_id = get_video_id(url)

    if not video_id:
        return {
            "success": False,
            "message": "Invalid YouTube URL."
        }

    try:
        api = YouTubeTranscriptApi()

        # Fetch available transcript languages
        transcript_list = api.list(video_id)

        # Prefer manually created English, then generated English.
        # If unavailable, use the video's original available language.
        try:
            selected = transcript_list.find_manually_created_transcript(
                ["en"]
            )
        except Exception:
            try:
                selected = transcript_list.find_generated_transcript(
                    ["en"]
                )
            except Exception:
                selected = next(iter(transcript_list))

        fetched = selected.fetch()

        lines = [item.text for item in fetched]
        text = "\n".join(lines)

        if not text.strip():
            return {
                "success": False,
                "message": "Transcript is empty or unavailable."
            }

        return {
            "success": True,
            "videoId": video_id,
            "language": selected.language,
            "languageCode": selected.language_code,
            "transcript": text
        }

    except Exception as error:
        return {
            "success": False,
            "message": "Transcript unavailable for this video.",
            "details": str(error)
        }


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({
            "success": False,
            "message": "YouTube URL is required."
        }))
        sys.exit(0)

    result = extract_transcript(sys.argv[1])
    print(json.dumps(result, ensure_ascii=False))
