# mailse

## Deployment notes

1. Ensure upload and JSON directories are writable by the `hestiamail` user:

   ```bash
   sudo chown -R hestiamail:hestiamail /var/www/ma1lse/images
   sudo chmod 775 /var/www/ma1lse/images /var/www/ma1lse/images/uploads
   ```

   JSON files in `content/` should also belong to `hestiamail` and have mode `664`.

2. Verify permissions:

   ```bash
   sudo -u hestiamail touch /var/www/ma1lse/images/uploads/test && rm /var/www/ma1lse/images/uploads/test
   ```

3. Example successful response from `upload.php` or `save.php`:

   ```json
   {"success": true, "path": "images/uploads/example.jpg"}
   ```

