# Little Companions local preview

From this repository, run:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/. Use `/guides.html` for the product FAQ and buying
guides, `/wholesale.html` for retailer enquiries, and `/contact.html` for the
contact options. The enquiry form uses a production service limited to
approved origins. Local preview uses the email option. Design Lab is paused.
