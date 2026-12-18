package com.batallagroup.vor;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.tasks.Task;
import com.google.android.play.core.review.ReviewInfo;
import com.google.android.play.core.review.ReviewManager;
import com.google.android.play.core.review.ReviewManagerFactory;

@CapacitorPlugin(name = "PlayReview")
public class PlayReviewPlugin extends Plugin {
    @PluginMethod
    public void requestReview(PluginCall call) {
        if (getActivity() == null) {
            JSObject ret = new JSObject();
            ret.put("launched", false);
            call.resolve(ret);
            return;
        }
        try {
            ReviewManager manager = ReviewManagerFactory.create(getContext());
            Task<ReviewInfo> request = manager.requestReviewFlow();
            request.addOnCompleteListener(task -> {
                if (task.isSuccessful() && getActivity() != null) {
                    ReviewInfo reviewInfo = task.getResult();
                    getActivity().runOnUiThread(() -> {
                        Task<Void> flow = manager.launchReviewFlow(getActivity(), reviewInfo);
                        flow.addOnCompleteListener(flowTask -> {
                            JSObject ret = new JSObject();
                            ret.put("launched", true);
                            call.resolve(ret);
                        });
                    });
                } else {
                    JSObject ret = new JSObject();
                    ret.put("launched", false);
                    call.resolve(ret);
                }
            });
        } catch (Exception e) {
            JSObject ret = new JSObject();
            ret.put("launched", false);
            call.resolve(ret);
        }
    }
}
