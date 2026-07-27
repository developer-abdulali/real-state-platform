import { propertiesStyles as styles } from "../../assets/dummyStyles";

const PropertyCardSkeleton = () => {
  return (
    <div className={styles.skeletonCard}>
      <div className="h-[220px] bg-slate-200 w-full relative">
        <div className="absolute top-4 left-4 h-6 w-20 bg-slate-300 rounded-full"></div>
        <div className="absolute bottom-3 left-4 h-7 w-32 bg-slate-300 rounded-lg"></div>
      </div>
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div className="flex justify-between items-center">
          <div className="h-4 w-24 bg-slate-200 rounded"></div>
          <div className="h-4 w-12 bg-slate-200 rounded"></div>
        </div>
        <div className="h-5 w-3/4 bg-slate-200 rounded"></div>
        <div className="h-4 w-1/2 bg-slate-200 rounded"></div>
        <div className="grid grid-cols-3 gap-2 py-3 border-t border-slate-100 mt-auto">
          <div className="h-8 bg-slate-100 rounded"></div>
          <div className="h-8 bg-slate-100 rounded"></div>
          <div className="h-8 bg-slate-100 rounded"></div>
        </div>
        <div className="h-10 bg-slate-200 rounded-xl w-full mt-2"></div>
      </div>
    </div>
  );
};

export default PropertyCardSkeleton;
