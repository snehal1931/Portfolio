import { motion } from 'framer-motion';
import { GitPullRequest, GitCommit, GitMerge, Star } from 'lucide-react';
import { Section } from '../components/Section';

export function OpenSource() {
  const stats = [
    { label: "Pull Requests", value: "150+", icon: GitPullRequest, color: "text-primary" },
    { label: "Commits", value: "1.2k+", icon: GitCommit, color: "text-secondary" },
    { label: "Issues Solved", value: "45+", icon: GitMerge, color: "text-success" },
    { label: "Stars Earned", value: "320+", icon: Star, color: "text-highlight" },
  ];

  return (
    <Section id="opensource" title="Open Source" description="My contributions to the developer community and major open-source projects.">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* GitHub Stats Grid */}
        <div className="lg:col-span-1 grid grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border shadow-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-border transition-colors"
              >
                <Icon className={`w-8 h-8 mb-3 ${stat.color}`} />
                <h4 className="text-2xl font-bold text-text mb-1">{stat.value}</h4>
                <p className="text-xs font-medium text-body">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Highlighted Contributions */}
        <div className="lg:col-span-2 space-y-4">
          {[
            {
              repo: "tensorflow/tensorflow",
              desc: "Optimized data loading pipeline for image processing, reducing latency by 15%.",
              pr: "#51243",
              status: "Merged"
            },
            {
              repo: "pytorch/vision",
              desc: "Added new data augmentation transforms for medical imaging datasets.",
              pr: "#3892",
              status: "Merged"
            },
            {
              repo: "scikit-learn/scikit-learn",
              desc: "Fixed edge case in KMeans initialization algorithm.",
              pr: "#21456",
              status: "Merged"
            }
          ].map((contrib, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card/50 border border-border shadow-sm p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-card transition-colors"
            >
              <div>
                <a href="#" className="text-lg font-heading font-semibold text-primary hover:underline mb-1 inline-block">
                  {contrib.repo}
                </a>
                <p className="text-sm text-body">{contrib.desc}</p>
              </div>
              <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 sm:gap-1 shrink-0">
                <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded">
                  {contrib.status}
                </span>
                <span className="text-xs font-mono text-muted">{contrib.pr}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
