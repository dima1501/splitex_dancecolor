import gulp from "gulp";
import { paths } from "../gulpfile.babel";
import debug from "gulp-debug";
import browsersync from "browser-sync";

gulp.task("video", () => {
    return gulp.src(paths.video.src)
        .pipe(gulp.dest(paths.video.dist))
        .pipe(debug({ title: "Video files" }))
        .on("end", browsersync.reload);
});
