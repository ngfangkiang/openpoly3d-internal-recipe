// Asset: wooden_cargo_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Frontier Covered Cargo Wagon with 4 articulated spoked wheels, steering front axle, drop tailgate & removable canvas top.
export const meta = {
    id: 'wooden_cargo_wagon',
    name: 'Wooden Cargo Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_tailgate', 'cargo_carrier'],
    sceneTags: ['vehicle', 'wagon', 'cart', 'wooden', 'frontier', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_oak', options: ['frontier_oak', 'royal_merchant', 'midnight_caravan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.3, step: 0.15 },
        hasCanvasTop: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontier Covered Wagon', values: { colorway: 'frontier_oak', accentColor: '', bedLength: 2.8, hasCanvasTop: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Farm Cart', values: { colorway: 'frontier_oak', accentColor: '', bedLength: 2.4, hasCanvasTop: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Merchant Caravan', values: { colorway: 'royal_merchant', accentColor: '', bedLength: 3.3, hasCanvasTop: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Lantern Caravan', values: { colorway: 'midnight_caravan', accentColor: '#FF9E2C', bedLength: 2.95, hasCanvasTop: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Royal Supply Wagon', values: { colorway: 'royal_merchant', accentColor: '#00E5FF', bedLength: 3.1, hasCanvasTop: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frontier_wooden_barrel', 'medieval_supply_crate', 'cobblestone_trade_road', 'iron_oil_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_oak', 'royal_merchant', 'midnight_caravan'], 'frontier_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.4, 3.3, 2.8);
    const hasCanvasTop = options.hasCanvasTop !== undefined ? Boolean(options.hasCanvasTop) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasCanvasTop, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frontier_oak: { wood: '#9C6B3F', woodDark: '#6E4726', canvas: '#F2E7D2', trim: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', light: '#FF9E2C' },
        royal_merchant: { wood: '#875332', woodDark: '#59341D', canvas: '#F6F0E4', trim: '#2F6FD6', iron: '#333B46', brass: '#E0B252', leather: '#4C2E1B', light: '#FFBE55' },
        midnight_caravan: { wood: '#5B4333', woodDark: '#3A2A20', canvas: '#C5B8A5', trim: '#3B8C5A', iron: '#2A3038', brass: '#C49342', leather: '#3B281B', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_oak;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = bedLength * S;
    const bedW = 1.48 * S;
    const rWheelFront = 0.44 * S;
    const rWheelRear = 0.54 * S;
    const bedBottomY = rWheelRear + 0.24 * S;
    const bedFloorH = 0.07 * S;
    const bedFloorTopY = bedBottomY + bedFloorH;
    const sideH = 0.58 * S;

    const L = strictLayout({
        S, length: len, halfL: len * 0.5, bedW, bedHalfW: bedW * 0.5,
        rWheelFront, rWheelRear, wheelW: 0.12 * S,
        trackHalfW: bedW * 0.5 + 0.15 * S,
        frontAxleZ: len * 0.32, rearAxleZ: -len * 0.34,
        bedBottomY, bedFloorH, bedFloorTopY, sideH,
        railTopY: bedFloorTopY + sideH,
        sideThick: 0.055 * S, canopyH: 0.96 * S,
        tongueLen: 1.42 * S, seatZ: len * 0.35
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_wagon_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matWoodWheel = makeMat('mat_wagon_wood_wheel', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWoodWheelDark = makeMat('mat_wagon_wood_wheel_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal' });
    const matIronWheel = makeMat('mat_wagon_iron_wheel', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal', aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrassWheel = makeMat('mat_wagon_brass_wheel', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matCanvas = makeMat('mat_wagon_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_wagon_trim', 'primary_surface', { color: pal.trim, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_wagon_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matSack = makeMat('mat_wagon_sack', 'cloth_accent', { color: '#C7A97C', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_wagon_glass', 'glass_clear', { color: '#FFF0CC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matLantern = makeMat('mat_wagon_lantern', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matTailGlow = makeMat('mat_wagon_tail_glow', 'emissive_core', {
        color: '#FF4E2A', roughness: 0.14, metalness: 0.04,
        emissive: '#FF4E2A', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF4E2A', dayEmissiveIntensity: 0.28, nightEmissive: '#FF4E2A', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matBannerDecal = makeCanvasDecal('mat_wagon_banner_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.woodDark;
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MERCHANT GUILD', w * 0.5, h * 0.44, w - 76);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText('EXPRESS CARAVAN · EST. 1874', w * 0.5, h * 0.75, w - 96);
    }, { width: 512, height: 128, roughness: 0.65, metalness: 0.08 });

    const matCrestDecal = makeCanvasDecal('mat_wagon_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
            ctx.stroke();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wagon_wood_wheel) matByName.mat_wagon_wood_wheel.color.set(p.wood);
        if (matByName.mat_wagon_wood_dark) matByName.mat_wagon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wagon_wood_wheel_dark) matByName.mat_wagon_wood_wheel_dark.color.set(p.woodDark);
        if (matByName.mat_wagon_canvas) matByName.mat_wagon_canvas.color.set(p.canvas);
        if (matByName.mat_wagon_trim) matByName.mat_wagon_trim.color.set(p.trim);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
        if (matByName.mat_wagon_brass_wheel) matByName.mat_wagon_brass_wheel.color.set(p.brass);
        if (matByName.mat_wagon_lantern) {
            matByName.mat_wagon_lantern.color.set(lx);
            setDayEmissive(matByName.mat_wagon_lantern, lx, 0.32);
            setNightEmissive(matByName.mat_wagon_lantern, lx, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Undercarriage: axles, bolsters, reach beams, leaf springs & turntable
    const reachLen = L.frontAxleZ - L.rearAxleZ + 0.34 * S;
    const reachMidZ = (L.frontAxleZ + L.rearAxleZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const reach = makeMesh(`reach_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.085 * S, reachLen, 0.014 * S, 2, 2.4)), matWoodDark);
        reach.position.set(sgn * L.bedHalfW * 0.44, L.bedBottomY - 0.04 * S, reachMidZ);
        chassisPivot.add(reach);
    }

    const bolsterFrontH = L.bedBottomY - L.rWheelFront + 0.02 * S;
    const bolsterFront = makeMesh('front_bolster', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, bolsterFrontH, 0.14 * S, 0.018 * S, 2, 2.4)), matWoodDark);
    bolsterFront.position.set(0, L.rWheelFront + bolsterFrontH * 0.5, L.frontAxleZ);
    const turntableGeo = makeLatheProfile([[0, 0], [0.28 * S, 0], [0.28 * S, 0.036 * S], [0, 0.036 * S]], 16);
    const turntable = makeMesh('front_turntable', turntableGeo, matIron);
    turntable.position.set(0, L.bedBottomY - 0.028 * S, L.frontAxleZ);
    turntableGeo.dispose();

    const bolsterRearH = L.bedBottomY - L.rWheelRear + 0.02 * S;
    const bolsterRear = makeMesh('rear_bolster', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, bolsterRearH, 0.14 * S, 0.018 * S, 2, 2.4)), matWoodDark);
    bolsterRear.position.set(0, L.rWheelRear + bolsterRearH * 0.5, L.rearAxleZ);
    chassisPivot.add(bolsterFront, turntable, bolsterRear);

    for (const [axleTag, zPos, rW] of [['f', L.frontAxleZ, L.rWheelFront], ['r', L.rearAxleZ, L.rWheelRear]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, rW, zPos], [L.trackHalfW, rW, zPos], 0.042 * S, matIron, { parent: chassisPivot });
        const woodAxle = makeMesh(`axle_beam_${axleTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 1.06, 0.10 * S, 0.11 * S, 0.016 * S, 2, 2.4)), matWoodDark);
        woodAxle.position.set(0, rW + 0.04 * S, zPos);
        chassisPivot.add(woodAxle);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.bedHalfW * 0.72);
            const yTop = L.bedBottomY + 0.01 * S;
            const yMid = rW + 0.08 * S;
            const springPts = [
                [sx, yTop, zPos - 0.34 * S],
                [sx, yMid + (yTop - yMid) * 0.32, zPos - 0.18 * S],
                [sx, yMid, zPos],
                [sx, yMid + (yTop - yMid) * 0.32, zPos + 0.18 * S],
                [sx, yTop, zPos + 0.34 * S]
            ];
            const springGeo = makeTaperedTube(springPts, [0.022 * S, 0.028 * S, 0.032 * S, 0.028 * S, 0.022 * S], 12, 6, { profile: 'rect', aspect: 0.55, normalHint: [0, 1, 0] });
            chassisPivot.add(makeMesh(`leaf_spring_${axleTag}${sideTag}`, springGeo, matIron));
            springGeo.dispose();
        }
    }

    // 2. Articulated Front Draft Tongue & Whiffletree Yoke
    const tonguePivot = markNamedPart(mountPivotAtLocal('tongue_pivot', chassisPivot, [0, L.rWheelFront + 0.06 * S, L.frontAxleZ + 0.06 * S], {
        role: 'hitch_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 22] }
    }));
    const tongueOffset = makeOffsetGroup(tonguePivot, 'tongue_offset', { rot: [0.08, 0, 0] });
    const tongueBar = makeMesh('draft_tongue', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.07 * S, L.tongueLen, 0.014 * S, 2, 2.5)), matWoodDark);
    tongueBar.position.set(0, 0, L.tongueLen * 0.5);
    const doubletree = makeMesh('doubletree_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.062 * S, 0.08 * S, 0.012 * S, 2, 2.5)), matWood);
    doubletree.position.set(0, 0.055 * S, 0.24 * S);
    const hitchCollar = makeMesh('hitch_collar', makeRoundedBox(0.095 * S, 0.092 * S, 0.12 * S, 0.012 * S, 2, 2.6), matIron);
    hitchCollar.position.set(0, 0, L.tongueLen - 0.04 * S);
    const hitchRingGeo = new THREE.TorusGeometry(0.058 * S, 0.014 * S, 6, 12);
    hitchRingGeo.rotateX(Math.PI * 0.5);
    const hitchRing = makeMesh('hitch_ring', hitchRingGeo, matIron);
    hitchRing.position.set(0, 0, L.tongueLen + 0.045 * S);
    hitchRingGeo.dispose();
    tongueOffset.add(tongueBar, doubletree, hitchCollar, hitchRing);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`tongue_brace_${tag}`, [sgn * 0.36 * S, 0.04 * S, 0.02 * S], [sgn * 0.02 * S, 0, 0.58 * S], 0.024 * S, matIron, { parent: tongueOffset });
        const whiffle = makeMesh(`whiffletree_${tag}`, makeRoundedBox(0.38 * S, 0.048 * S, 0.058 * S, 0.010 * S, 2, 2.5), matWoodDark);
        whiffle.position.set(sgn * 0.42 * S, 0.055 * S, 0.36 * S);
        tongueOffset.add(whiffle);
    }

    // 3. Wagon Bed, Flared Sideboards, Stakes, Driver Bench & Openable Rear Tailgate
    const bedFloor = markNamedPart(makeMesh('wagon_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedFloorH, L.length, 0.016 * S, 2, 2.4)), matWoodDark));
    bedFloor.position.set(0, L.bedBottomY + L.bedFloorH * 0.5, 0);
    chassisPivot.add(bedFloor);

    for (let i = 0; i < 4; i++) {
        const jz = -L.halfL + 0.22 * S + (i / 3) * (L.length - 0.44 * S);
        const joist = makeMesh(`bed_joist_${i}`, makeRoundedBox(L.bedW * 0.96, 0.055 * S, 0.075 * S, 0.010 * S, 2, 2.5), matWoodDark);
        joist.position.set(0, L.bedBottomY - 0.022 * S, jz);
        chassisPivot.add(joist);
    }

    let sideboardLeft = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sb = makeMesh(`sideboard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick, L.sideH, L.length, 0.012 * S, 2, 2.4)), matWood);
        sb.position.set(sgn * (L.bedHalfW - L.sideThick * 0.5), L.bedFloorTopY + L.sideH * 0.5 - 0.01 * S, 0);
        if (sgn > 0) sideboardLeft = sb;

        const topRail = makeMesh(`side_top_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick + 0.026 * S, 0.058 * S, L.length + 0.04 * S, 0.012 * S, 2, 2.4)), matWoodDark);
        topRail.position.set(sgn * (L.bedHalfW - L.sideThick * 0.4), L.railTopY + 0.018 * S, 0);

        const trimBand = makeMesh(`side_trim_band_${tag}`, makeRoundedBox(0.022 * S, 0.095 * S, L.length - 0.04 * S, 0.006 * S, 1, 2.6), matTrim);
        trimBand.position.set(sgn * (L.bedHalfW + 0.006 * S), L.bedFloorTopY + L.sideH * 0.78, 0);
        chassisPivot.add(sb, topRail, trimBand);

        const stakeZs = [-L.halfL + 0.09 * S, -L.halfL * 0.54, L.halfL * 0.54, L.halfL - 0.09 * S];
        for (const [idx, sz] of stakeZs.entries()) {
            const stake = makeMesh(`side_stake_${tag}_${idx}`, makeRoundedBox(0.042 * S, L.sideH + 0.08 * S, 0.068 * S, 0.008 * S, 2, 2.5), matWoodDark);
            stake.position.set(sgn * (L.bedHalfW + 0.016 * S), L.bedFloorTopY + L.sideH * 0.48, sz);
            const strap = makeMesh(`side_iron_strap_${tag}_${idx}`, makeRoundedBox(0.048 * S, 0.042 * S, 0.076 * S, 0.005 * S, 1, 2.6), matIron);
            strap.position.set(sgn * (L.bedHalfW + 0.018 * S), L.bedFloorTopY + 0.06 * S, sz);
            chassisPivot.add(stake, strap);
        }
    }

    if (sideboardLeft) {
        mountSurfaceDecal('wagon_side_banner', sideboardLeft, matBannerDecal, [L.length * 0.44, L.sideH * 0.42], {
            face: '+x', surfaceOffset: 0.0045, offsetUV: [0, -0.05 * S], conformToSurface: 'auto'
        });
    }

    // Front Headboard, Footboard & Kickboard
    const frontBoard = makeMesh('front_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.sideThick * 1.4, L.sideH * 0.92, 0.06 * S, 0.012 * S, 2, 2.4)), matWood);
    frontBoard.position.set(0, L.bedFloorTopY + L.sideH * 0.45, L.halfL - 0.04 * S);
    const footBoard = makeMesh('front_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.88, 0.052 * S, 0.34 * S, 0.012 * S, 2, 2.5)), matWoodDark);
    footBoard.position.set(0, L.bedFloorTopY + 0.10 * S, L.halfL + 0.14 * S);
    const dashBoard = makeMesh('front_dashboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.86, 0.36 * S, 0.052 * S, 0.012 * S, 2, 2.5)), matWood);
    dashBoard.position.set(0, L.bedFloorTopY + 0.28 * S, L.halfL + 0.28 * S);
    dashBoard.rotation.x = 0.22;
    chassisPivot.add(frontBoard, footBoard, dashBoard);

    mountSurfaceDecal('wagon_front_crest', dashBoard, matCrestDecal, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`footboard_bracket_${tag}`, [sgn * L.bedHalfW * 0.72, L.bedBottomY, L.halfL - 0.08 * S], [sgn * L.bedHalfW * 0.72, L.bedFloorTopY + 0.10 * S, L.halfL + 0.26 * S], 0.022 * S, matIron, { parent: chassisPivot });
    }

    // Driver Bench Seat + Hinged Under-Seat Storage Lid + Asymmetric Right-Side Hand Brake
    const seatBoxW = L.bedW - L.sideThick * 2.2;
    const seatBoxH = 0.34 * S;
    const seatBoxD = 0.44 * S;
    const seatBase = makeMesh('driver_seat_box', bakeConvexEdgeHighlight(makeRoundedBox(seatBoxW, seatBoxH, seatBoxD, 0.014 * S, 2, 2.4)), matWoodDark);
    seatBase.position.set(0, L.bedFloorTopY + seatBoxH * 0.5 - 0.01 * S, L.seatZ);
    chassisPivot.add(seatBase);

    const seatLidPivot = markNamedPart(mountPivotAtLocal('seat_lid_pivot', chassisPivot, [0, L.bedFloorTopY + seatBoxH - 0.01 * S, L.seatZ - seatBoxD * 0.46], {
        role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-80, 0] }
    }));
    const seatLidOffset = makeOffsetGroup(seatLidPivot, 'seat_lid_offset', { rot: [-openAmount * 0.95, 0, 0] });
    const seatPlank = makeMesh('driver_seat_plank', bakeConvexEdgeHighlight(makeRoundedBox(seatBoxW + 0.06 * S, 0.048 * S, seatBoxD + 0.04 * S, 0.012 * S, 2, 2.4)), matWood);
    seatPlank.position.set(0, 0.022 * S, seatBoxD * 0.46);
    const seatCushion = makeMesh('driver_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(seatBoxW * 0.88, 0.072 * S, seatBoxD * 0.82, 0.026 * S, 2, 2.2)), matLeather);
    seatCushion.position.set(0, 0.068 * S, seatBoxD * 0.46);
    seatLidOffset.add(seatPlank, seatCushion);

    const seatBack = makeMesh('driver_seat_backrest', bakeConvexEdgeHighlight(makeRoundedBox(seatBoxW + 0.04 * S, 0.30 * S, 0.052 * S, 0.014 * S, 2, 2.4)), matWood);
    seatBack.position.set(0, L.bedFloorTopY + seatBoxH + 0.24 * S, L.seatZ - seatBoxD * 0.52);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(seatBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armRail = makeMesh(`seat_armrest_${tag}`, makeRoundedBox(0.052 * S, 0.048 * S, seatBoxD * 0.96, 0.012 * S, 2, 2.4), matIron);
        armRail.position.set(sgn * (seatBoxW * 0.5 + 0.01 * S), L.bedFloorTopY + seatBoxH + 0.22 * S, L.seatZ);
        makeStrutBetween(`seat_arm_post_${tag}`, [sgn * (seatBoxW * 0.5 + 0.01 * S), L.bedFloorTopY + seatBoxH - 0.02 * S, L.seatZ + seatBoxD * 0.34], [sgn * (seatBoxW * 0.5 + 0.01 * S), L.bedFloorTopY + seatBoxH + 0.22 * S, L.seatZ + seatBoxD * 0.34], 0.018 * S, matIron, { parent: chassisPivot });
        chassisPivot.add(armRail);
    }

    // Asymmetric Right-Side Hand Brake Lever
    makeStrutBetween('hand_brake_lever', [-L.bedHalfW - 0.04 * S, L.bedFloorTopY + 0.14 * S, L.seatZ + 0.08 * S], [-L.bedHalfW - 0.08 * S, L.railTopY + 0.28 * S, L.seatZ + 0.22 * S], 0.018 * S, matIron, { parent: chassisPivot });
    const brakeGrip = makeMesh('hand_brake_grip', makeRoundedBox(0.042 * S, 0.13 * S, 0.042 * S, 0.014 * S, 2, 2.4), matLeather);
    brakeGrip.position.set(-L.bedHalfW - 0.08 * S, L.railTopY + 0.28 * S, L.seatZ + 0.22 * S);
    brakeGrip.rotation.x = 0.24;
    chassisPivot.add(brakeGrip);

    // Rear Hinged Tailgate (swings backward -X)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorTopY, -L.halfL + 0.03 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-100, 0] }
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.55, 0, 0] });
    const tailgateW = L.bedW - L.sideThick * 2.1;
    const tailgatePlank = makeMesh('tailgate_plank', bakeConvexEdgeHighlight(makeRoundedBox(tailgateW, L.sideH * 0.94, 0.056 * S, 0.012 * S, 2, 2.4)), matWood);
    tailgatePlank.position.set(0, L.sideH * 0.47, 0);
    const tailgateCap = makeMesh('tailgate_top_cap', makeRoundedBox(tailgateW + 0.02 * S, 0.048 * S, 0.068 * S, 0.010 * S, 2, 2.4), matWoodDark);
    tailgateCap.position.set(0, L.sideH * 0.94, 0);
    tailgateOffset.add(tailgatePlank, tailgateCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeStrap = makeMesh(`tailgate_hinge_${tag}`, makeRoundedBox(0.062 * S, L.sideH * 0.86, 0.068 * S, 0.006 * S, 1, 2.6), matIron);
        hingeStrap.position.set(sgn * (tailgateW * 0.36), L.sideH * 0.44, -0.006 * S);
        const latchPin = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.045 * S, 0.09 * S, 0.045 * S, 0.008 * S, 1, 2.6), matBrass);
        latchPin.position.set(sgn * (tailgateW * 0.47), L.sideH * 0.84, -0.025 * S);
        tailgateOffset.add(hingeStrap, latchPin);
    }

    // 4. Optional Arched Canvas Canopy (Watertight Double-Walled Loft + 5 Bent Hickory Bows)
    if (hasCanvasTop) {
        const canopyStartZ = -L.halfL - 0.06 * S;
        const canopyEndZ = L.halfL - 0.24 * S;
        const bowCount = 5;
        const archHalfW = L.bedHalfW + 0.03 * S;
        const archThick = 0.028 * S;

        for (let b = 0; b < bowCount; b++) {
            const bz = canopyStartZ + 0.10 * S + (b / (bowCount - 1)) * (canopyEndZ - canopyStartZ - 0.20 * S);
            const bowPts = [];
            for (let k = 0; k <= 12; k++) {
                const ang = (k / 12) * Math.PI;
                const bx = Math.cos(ang) * (archHalfW - 0.025 * S);
                const by = L.railTopY - 0.04 * S + Math.sin(ang) * (L.canopyH - 0.02 * S);
                bowPts.push([bx, by, bz]);
            }
            const bowGeo = makeTaperedTube(bowPts, 0.022 * S, 16, 6, { normalHint: [0, 0, 1] });
            chassisPivot.add(makeMesh(`canopy_bow_${b}`, bowGeo, matWoodDark));
            bowGeo.dispose();
        }

        const buildArchProfile = (rx, ry, thick, segs) => {
            const pts = [];
            for (let i = 0; i <= segs; i++) {
                const a = (i / segs) * Math.PI;
                pts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
            }
            for (let i = segs; i >= 0; i--) {
                const a = (i / segs) * Math.PI;
                pts.push([Math.cos(a) * (rx - thick), Math.max(0, Math.sin(a) * (ry - thick))]);
            }
            return pts;
        };

        const archProf = buildArchProfile(archHalfW, L.canopyH, archThick, 14);
        const loftSteps = 9;
        const loftPath = [];
        const loftStations = [];
        for (let i = 0; i < loftSteps; i++) {
            const t = i / (loftSteps - 1);
            const zVal = canopyStartZ + t * (canopyEndZ - canopyStartZ);
            const isEnd = i === 0 || i === loftSteps - 1;
            const ribWave = isEnd ? 1.03 : (i % 2 === 0 ? 1.01 : 0.982);
            loftPath.push([0, L.railTopY - 0.02 * S, zVal]);
            loftStations.push({ t, profile: archProf, scaleX: ribWave, scaleY: ribWave });
        }
        const canopyGeo = makeLoftSurface(loftPath, loftStations, {
            tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
        });
        chassisPivot.add(markNamedPart(makeMesh('wagon_canvas_canopy', canopyGeo, matCanvas)));
        canopyGeo.dispose();

        // Rolled Rear Tie-Back Canvas Curtain + Side Tie-Down Straps
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rollPts = [
                [sgn * (archHalfW - 0.06 * S), L.railTopY + 0.04 * S, canopyStartZ + 0.03 * S],
                [sgn * (archHalfW - 0.14 * S), L.railTopY + L.canopyH * 0.45, canopyStartZ + 0.03 * S],
                [sgn * (archHalfW * 0.45), L.railTopY + L.canopyH * 0.84, canopyStartZ + 0.03 * S]
            ];
            const rollGeo = makeTaperedTube(rollPts, [0.055 * S, 0.068 * S, 0.045 * S], 10, 7, { normalHint: [0, 0, 1] });
            chassisPivot.add(makeMesh(`rear_curtain_roll_${tag}`, rollGeo, matCanvas));
            rollGeo.dispose();

            for (let r = 0; r < 3; r++) {
                const rz = canopyStartZ + 0.25 * S + (r / 2) * (canopyEndZ - canopyStartZ - 0.5 * S);
                const rope = makeMesh(`canopy_tie_${tag}_${r}`, makeRoundedBox(0.026 * S, 0.14 * S, 0.028 * S, 0.006 * S, 1, 2.5), matLeather);
                rope.position.set(sgn * (L.bedHalfW + 0.022 * S), L.railTopY - 0.05 * S, rz);
                chassisPivot.add(rope);
            }
        }
    }

    // 5. Hero Asymmetry: Right-Side Strapped Water Cask & Front/Rear Brass Oil Lanterns
    const rCask = 0.18 * S;
    const caskLen = 0.56 * S;
    const caskGeo = makeLatheProfile([
        [0, -caskLen * 0.5], [rCask * 0.84, -caskLen * 0.5], [rCask * 0.94, -caskLen * 0.36],
        [rCask, 0], [rCask * 0.94, caskLen * 0.36], [rCask * 0.84, caskLen * 0.5], [0, caskLen * 0.5]
    ], 14);
    caskGeo.rotateX(Math.PI * 0.5);
    const sideCask = makeMesh('side_water_cask', caskGeo, matWoodDark);
    sideCask.position.set(-L.bedHalfW - rCask * 0.78, L.bedFloorTopY + L.sideH * 0.54, -0.06 * S);
    caskGeo.dispose();
    chassisPivot.add(sideCask);

    const hoopGeo = new THREE.TorusGeometry(rCask * 0.97, 0.014 * S, 6, 14);
    for (const hz of [-0.16 * S, 0.16 * S]) {
        const hoop = makeMesh(`cask_hoop_${hz > 0 ? 'f' : 'r'}`, hoopGeo, matIron);
        hoop.position.set(-L.bedHalfW - rCask * 0.78, L.bedFloorTopY + L.sideH * 0.54, -0.06 * S + hz);
        chassisPivot.add(hoop);
    }
    hoopGeo.dispose();

    const buildLantern = (prefix, pos, glowMat) => {
        const g = makeGroup(`${prefix}_group`);
        g.position.set(pos[0], pos[1], pos[2]);
        const capGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.068 * S, 0.05 * S], [0.032 * S, 0.09 * S], [0, 0.10 * S]], 10);
        const cap = makeMesh(`${prefix}_cap`, capGeo, matBrass);
        cap.position.set(0, 0.07 * S, 0);
        const baseGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.085 * S, 0.03 * S], [0.07 * S, 0.055 * S], [0, 0.055 * S]], 10);
        const base = makeMesh(`${prefix}_base`, baseGeo, matBrass);
        base.position.set(0, -0.10 * S, 0);
        const glass = makeMesh(`${prefix}_glass`, makeRoundedBox(0.115 * S, 0.13 * S, 0.115 * S, 0.022 * S, 2, 2.4), matGlass, false);
        glass.position.set(0, -0.005 * S, 0);
        const flame = makeMesh(`${prefix}_flame`, makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.45, seed: 11 }), glowMat, false);
        flame.position.set(0, -0.01 * S, 0);
        capGeo.dispose();
        baseGeo.dispose();
        g.add(cap, base, glass, flame);
        chassisPivot.add(g);
    };

    const frontLanternPos = [L.bedHalfW + 0.12 * S, L.railTopY + 0.16 * S, L.halfL - 0.10 * S];
    makeStrutBetween('front_lantern_hook', [L.bedHalfW - 0.01 * S, L.railTopY - 0.02 * S, L.halfL - 0.10 * S], [frontLanternPos[0], frontLanternPos[1] + 0.16 * S, frontLanternPos[2]], 0.016 * S, matIron, { parent: chassisPivot });
    buildLantern('front_lantern', frontLanternPos, matLantern);

    const rearLanternPos = [L.bedHalfW + 0.09 * S, L.railTopY - 0.04 * S, -L.halfL + 0.06 * S];
    makeStrutBetween('rear_lantern_hook', [L.bedHalfW - 0.01 * S, L.railTopY + 0.02 * S, -L.halfL + 0.06 * S], [rearLanternPos[0], rearLanternPos[1] + 0.14 * S, rearLanternPos[2]], 0.015 * S, matIron, { parent: chassisPivot });
    buildLantern('rear_lantern', rearLanternPos, matTailGlow);

    // 6. Interior Cargo Pack (Wooden Crates, Upright Oak Barrel & Grain Sack)
    const crate1 = makeMesh('cargo_crate_main', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.56 * S, 0.018 * S, 2, 2.4)), matWood);
    crate1.position.set(0.30 * S, L.bedFloorTopY + 0.21 * S, -L.halfL + 0.54 * S);
    crate1.rotation.y = (rand() - 0.5) * 0.10;
    const crate2 = makeMesh('cargo_crate_small', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.42 * S, 0.016 * S, 2, 2.4)), matWoodDark);
    crate2.position.set(0.28 * S, L.bedFloorTopY + 0.59 * S, -L.halfL + 0.52 * S);
    crate2.rotation.y = 0.14;

    const rCargoBarrel = 0.22 * S;
    const cargoBarrelH = 0.56 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rCargoBarrel * 0.85, 0], [rCargoBarrel, cargoBarrelH * 0.5],
        [rCargoBarrel * 0.85, cargoBarrelH], [0, cargoBarrelH]
    ], 14);
    const cargoBarrel = makeMesh('cargo_barrel', barrelGeo, matWoodDark);
    cargoBarrel.position.set(-0.34 * S, L.bedFloorTopY - 0.01 * S, -L.halfL + 0.48 * S);
    barrelGeo.dispose();

    const grainSack = makeMesh('cargo_grain_sack', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.45, seed: 27 }), matSack);
    grainSack.position.set(-0.22 * S, L.bedFloorTopY + 0.16 * S, 0.04 * S);
    grainSack.rotation.y = -0.18;
    chassisPivot.add(crate1, crate2, cargoBarrel, grainSack);

    // 7. Four Custom Spoked Wooden Wagon Wheels (Radial X AO, Articulated Front Steering)
    const buildSpokedWheel = (wheelName, parentNode, rW) => {
        const wGroup = makeGroup(`${wheelName}_grp`);
        const rInner = rW - 0.075 * S;

        const ironTireGeo = new THREE.TorusGeometry(rW - 0.016 * S, 0.020 * S, 8, 18);
        ironTireGeo.rotateY(Math.PI * 0.5);
        const ironTire = makeMesh(`${wheelName}_iron_tire`, ironTireGeo, matIronWheel);
        ironTireGeo.dispose();

        const felloeGeo = new THREE.TorusGeometry(rInner + 0.022 * S, 0.036 * S, 8, 18);
        felloeGeo.rotateY(Math.PI * 0.5);
        const felloe = makeMesh(`${wheelName}_felloe`, felloeGeo, matWoodWheel);
        felloeGeo.dispose();

        const rHub = 0.105 * S;
        const hubGeo = makeLatheProfile([
            [0, -0.12 * S], [rHub * 0.72, -0.12 * S], [rHub, -0.05 * S],
            [rHub, 0.05 * S], [rHub * 0.78, 0.12 * S], [0, 0.12 * S]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        const hub = makeMesh(`${wheelName}_hub`, hubGeo, matWoodWheelDark);
        hubGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.135 * S], [rHub * 0.56, -0.135 * S], [rHub * 0.56, 0.135 * S], [0, 0.135 * S]
        ], 10);
        capGeo.rotateZ(Math.PI * 0.5);
        const cap = makeMesh(`${wheelName}_hub_cap`, capGeo, matBrassWheel);
        capGeo.dispose();

        wGroup.add(ironTire, felloe, hub, cap);

        const spokeCount = 8;
        const spokeLen = rInner - rHub * 0.55;
        const spokeGeo = makeRoundedBox(0.036 * S, spokeLen, 0.036 * S, 0.008 * S, 1, 2.4);
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const spoke = makeMesh(`${wheelName}_spoke_${i}`, spokeGeo, matWoodWheel);
            const midR = rHub * 0.65 + spokeLen * 0.5;
            spoke.position.set(0, Math.cos(ang) * midR, Math.sin(ang) * midR);
            spoke.rotation.x = ang;
            wGroup.add(spoke);
        }
        spokeGeo.dispose();

        parentNode.add(wGroup);
        return wGroup;
    };

    for (const [axleTag, zPos, rW, canSteer] of [['f', L.frontAxleZ, L.rWheelFront, true], ['r', L.rearAxleZ, L.rWheelRear, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, rW, zPos], {
                    role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, rW, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildSpokedWheel(`wheel_${axleTag}${side}`, wPivot, rW);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.bedFloorTopY + seatBoxH + 0.09 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('hitch_point', tongueOffset, [0, 0, L.tongueLen + 0.05 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorTopY + 0.02 * S, -0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_wagon_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tonguePivot, { name: 'col_wagon_tongue', type: 'box', parentNode: tonguePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}