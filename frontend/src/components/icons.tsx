import {
  Activity01Icon, Alert01Icon, AlertCircleIcon, ArrowDown01Icon, ArrowDown02Icon, ArrowLeft01Icon, ArrowLeft02Icon,
  ArrowLeftDoubleIcon, ArrowRight01Icon, ArrowRight02Icon, ArrowRightDoubleIcon, ArrowUp01Icon, ArrowUp02Icon,
  ArrowUpRight01Icon, AtIcon, Award01Icon, Bookmark01Icon, BookmarkCheck01Icon, BookOpen01Icon, BrowserIcon,
  Calendar03Icon, Camera01Icon, Cancel01Icon, CancelCircleIcon, ChartColumnIcon, ChartDecreaseIcon,
  ChartIncreaseIcon, CheckListIcon, CheckmarkCircle02Icon, CircleDashedIcon, ClapperboardIcon, Clock01Icon,
  CloudUploadIcon, Comment01Icon, ComputerIcon, Copy01Icon, DashboardSpeed01Icon, DashboardSquare01Icon,
  Delete02Icon, FavouriteIcon, Film01Icon, FireIcon, FlashIcon, FloppyDiskIcon, FolderUploadIcon, GitForkIcon,
  GridViewIcon, HashtagIcon, HelpCircleIcon, HistoryIcon, Image01Icon, ImageNotFound01Icon, InformationCircleIcon,
  Key01Icon, Link01Icon, LinkSquare02Icon, ListViewIcon, LiveStreaming01Icon, Loading03Icon, Location01Icon,
  LockIcon, Logout01Icon, Mail01Icon, MailRemove01Icon, Megaphone01Icon, Menu01Icon, Message01Icon,
  MessageMultiple01Icon, MessageSquareReplyIcon, Moon02Icon, MusicNote01Icon, PanelLeftCloseIcon, PanelLeftIcon,
  PanelLeftOpenIcon, PauseCircleIcon, PencilEdit02Icon, PercentIcon, PlayCircleIcon, PlayIcon, PlaySquareIcon,
  PlusSignIcon, PowerServiceIcon, RefreshIcon, RotateLeft01Icon, RotateRight01Icon, Scissor01Icon, Search01Icon,
  SearchRemoveIcon, SentIcon, ServerStack01Icon, Settings01Icon, SquareIcon, StarIcon, Sun03Icon, Tag01Icon,
  TestTube01Icon, ThumbsUpIcon, Tick02Icon, Timer02Icon, UnfoldMoreIcon, Upload04Icon, UserAdd01Icon,
  UserCheck01Icon, UserMultipleIcon, UserRemove01Icon, Video01Icon, ViewIcon, ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import type { SVGProps } from 'react';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'ref'> & {
  size?: number | string;
  strokeWidth?: number;
};
export type AppIcon = (props: IconProps) => React.JSX.Element;

// one family at one stroke weight, named by the job each icon does; the control around an icon carries its name,
// so icons stay hidden from screen readers unless a caller passes its own aria props
function icon(source: IconSvgElement): AppIcon {
  return function Icon({ size = 16, strokeWidth = 1.7, className, ...rest }: IconProps) {
    return (
      <HugeiconsIcon
        icon={source}
        size={size}
        strokeWidth={strokeWidth}
        color="currentColor"
        aria-hidden="true"
        {...rest}
        className={className ? `shrink-0 ${className}` : 'shrink-0'}
      />
    );
  };
}

export const Activity = icon(Activity01Icon);
export const Add = icon(PlusSignIcon);
export const AlertCircle = icon(AlertCircleIcon);
export const AlertTriangle = icon(Alert01Icon);
export const ArrowDown = icon(ArrowDown02Icon);
export const ArrowLeft = icon(ArrowLeft02Icon);
export const ArrowRight = icon(ArrowRight02Icon);
export const ArrowUp = icon(ArrowUp02Icon);
export const ArrowUpRight = icon(ArrowUpRight01Icon);
export const At = icon(AtIcon);
export const Award = icon(Award01Icon);
export const Bars = icon(ChartColumnIcon);
export const Bookmark = icon(Bookmark01Icon);
export const BookmarkCheck = icon(BookmarkCheck01Icon);
export const Branch = icon(GitForkIcon);
export const Browser = icon(BrowserIcon);
export const Calendar = icon(Calendar03Icon);
export const Camera = icon(Camera01Icon);
export const Check = icon(Tick02Icon);
export const CheckCircle = icon(CheckmarkCircle02Icon);
export const Checklist = icon(CheckListIcon);
export const ChevronDown = icon(ArrowDown01Icon);
export const ChevronLeft = icon(ArrowLeft01Icon);
export const ChevronRight = icon(ArrowRight01Icon);
export const ChevronsLeft = icon(ArrowLeftDoubleIcon);
export const ChevronsRight = icon(ArrowRightDoubleIcon);
export const ChevronUp = icon(ArrowUp01Icon);
export const Clapperboard = icon(ClapperboardIcon);
export const Clock = icon(Clock01Icon);
export const Close = icon(Cancel01Icon);
export const CloseCircle = icon(CancelCircleIcon);
export const CloudUpload = icon(CloudUploadIcon);
export const Comment = icon(Comment01Icon);
export const Copy = icon(Copy01Icon);
export const Dashboard = icon(DashboardSquare01Icon);
export const DashedCircle = icon(CircleDashedIcon);
export const Delete = icon(Delete02Icon);
export const Docs = icon(BookOpen01Icon);
export const Edit = icon(PencilEdit02Icon);
export const External = icon(LinkSquare02Icon);
export const Eye = icon(ViewIcon);
export const EyeOff = icon(ViewOffSlashIcon);
export const Film = icon(Film01Icon);
export const Fire = icon(FireIcon);
export const Flash = icon(FlashIcon);
export const Flask = icon(TestTube01Icon);
export const FolderUpload = icon(FolderUploadIcon);
export const Gauge = icon(DashboardSpeed01Icon);
export const Grid = icon(GridViewIcon);
export const Hash = icon(HashtagIcon);
export const Heart = icon(FavouriteIcon);
export const Help = icon(HelpCircleIcon);
export const History = icon(HistoryIcon);
export const Image = icon(Image01Icon);
export const ImageOff = icon(ImageNotFound01Icon);
export const Info = icon(InformationCircleIcon);
export const Key = icon(Key01Icon);
export const LinkIcon = icon(Link01Icon);
export const List = icon(ListViewIcon);
export const Live = icon(LiveStreaming01Icon);
export const Loader = icon(Loading03Icon);
export const Location = icon(Location01Icon);
export const Lock = icon(LockIcon);
export const LogOut = icon(Logout01Icon);
export const Mail = icon(Mail01Icon);
export const MailWarning = icon(MailRemove01Icon);
export const Megaphone = icon(Megaphone01Icon);
export const Menu = icon(Menu01Icon);
export const Message = icon(Message01Icon);
export const Messages = icon(MessageMultiple01Icon);
export const Monitor = icon(ComputerIcon);
export const Moon = icon(Moon02Icon);
export const Music = icon(MusicNote01Icon);
export const PanelClose = icon(PanelLeftCloseIcon);
export const PanelLeft = icon(PanelLeftIcon);
export const PanelOpen = icon(PanelLeftOpenIcon);
export const PauseCircle = icon(PauseCircleIcon);
export const Percent = icon(PercentIcon);
export const Play = icon(PlayIcon);
export const PlayCircle = icon(PlayCircleIcon);
export const PlaySquare = icon(PlaySquareIcon);
export const Power = icon(PowerServiceIcon);
export const Refresh = icon(RefreshIcon);
export const Reply = icon(MessageSquareReplyIcon);
export const RotateLeft = icon(RotateLeft01Icon);
export const RotateRight = icon(RotateRight01Icon);
export const Save = icon(FloppyDiskIcon);
export const Scissors = icon(Scissor01Icon);
export const Search = icon(Search01Icon);
export const SearchOff = icon(SearchRemoveIcon);
export const Send = icon(SentIcon);
export const Server = icon(ServerStack01Icon);
export const Settings = icon(Settings01Icon);
export const Sort = icon(UnfoldMoreIcon);
export const Square = icon(SquareIcon);
export const Star = icon(StarIcon);
export const Sun = icon(Sun03Icon);
export const Tag = icon(Tag01Icon);
export const ThumbsUp = icon(ThumbsUpIcon);
export const Timer = icon(Timer02Icon);
export const TrendDown = icon(ChartDecreaseIcon);
export const TrendUp = icon(ChartIncreaseIcon);
export const Upload = icon(Upload04Icon);
export const UserAdd = icon(UserAdd01Icon);
export const UserCheck = icon(UserCheck01Icon);
export const UserRemove = icon(UserRemove01Icon);
export const Users = icon(UserMultipleIcon);
export const Video = icon(Video01Icon);
