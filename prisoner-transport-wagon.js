// Asset: prisoner_transport_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft (wheeled_vehicle) | Stylized Medieval/Frontier Iron-Barred Cage Wagon
// Features: 4 spoked iron-shod wheels (steerable front), recessed-jamb openable rear barred door, optional vaulted roof canopy, night guard lanterns, 512px crest & bounty decals.

export const meta = {
    id: 'prisoner_transport_wagon',
    name: 'Prisoner Transport Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'transport_cage'],
    sceneTags: ['vehicle', 'wagon', 'prisoner', 'medieval', 'cage_cart', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironwood_guard', options: ['ironwood_guard', 'royal_inquisition', 'frontier_marshal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wagonLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.2, max: 4.1, step: 0.15 },
        hasRoofCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironwood Guard Wagon', values: { colorway: 'ironwood_guard', accentColor: '', wagonLength: 3.6, hasRoofCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open-Top Frontier Cart', values: { colorway: 'frontier_marshal', accentColor: '', wagonLength: 3.2, hasRoofCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Royal Inquisition Open', values: { colorway: 'royal_inquisition', accentColor: '#FF9E2C', wagonLength: 4.1, hasRoofCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Escort Patrol', values: { colorway: 'ironwood_guard', accentColor: '#FF9E2C', wagonLength: 3.75, hasRoofCanopy: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Marshal Open-Cage', values: { colorway: 'frontier_marshal', accentColor: '#FF3B6B', wagonLength: 3.45, hasRoofCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_draft_horse', 'medieval_prison_guard', 'wooden_supply_cart', 'iron_cell_shackles_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironwood_guard', 'royal_inquisition', 'frontier_marshal'], 'ironwood_guard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wagonLength = clamp(options.wagonLength, 3.2, 4.1, 3.6);
    const hasRoofCanopy = options.hasRoofCanopy !== undefined ? Boolean(options.hasRoofCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wagonLength, hasRoofCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironwood_guard: { wood: '#8B5E3C', darkWood: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', leather: '#6B3E26', banner: '#C93B4B', glow: '#FF9E2C' },
        royal_inquisition: { wood: '#5A3F32', darkWood: '#3B2820', iron: '#2F343D', brass: '#E0B152', leather: '#7A2832', banner: '#2F4878', glow: '#FFB84D' },
        frontier_marshal: { wood: '#A47449', darkWood: '#6E4726', iron: '#434A52', brass: '#C99640', leather: '#5C3D28', banner: '#3B8C5A', glow: '#FF8C32' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironwood_guard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedL = wagonLength * 0.72 * S;
    const bedW = 1.56 * S;
    const rWheel = 0.50 * S;
    const bedY = rWheel + 0.24 * S;
    const bedTopY = bedY + 0.07 * S;
    const bedFrontZ = bedL * 0.5;
    const bedRearZ = -bedL * 0.5;
    const cageFrontZ = bedFrontZ - 0.74 * S;
    const cageRearZ = bedRearZ + 0.06 * S;
    const cageH = 1.38 * S;
    const cageTopY = bedTopY + cageH;

    const L = strictLayout({
        S, bedL, bedW, bedHalfW: bedW * 0.5, bedY, bedTopY, bedThick: 0.14 * S,
        bedFrontZ, bedRearZ,
        rWheel, tireW: 0.15 * S, trackHalfW: 0.96 * S,
        frontAxleZ: bedFrontZ - 0.44 * S, rearAxleZ: bedRearZ + 0.52 * S,
        cageFrontZ, cageRearZ, cageLen: cageFrontZ - cageRearZ,
        cageHalfW: bedW * 0.46, cageH, cageTopY, wainscotH: 0.44 * S,
        roofArchH: 0.28 * S, roofOverhang: 0.08 * S,
        driverSeatY: bedTopY + 0.48 * S, driverSeatZ: cageFrontZ + 0.34 * S,
        hitchLen: wagonLength * 0.32 * S,
        rBar: 0.022 * S, rPost: 0.044 * S, rHub: 0.105 * S
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matDarkWood = makeMat('mat_wagon_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_wagon_leather', 'cloth_accent', { color: pal.leather, roughness: 0.66, metalness: 0.03, microKind: 'leather' });
    const matBanner = makeMat('mat_wagon_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_wagon_rope', 'secondary_trim', { color: '#C8A97E', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFF2CC', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBountyDecal = makeCanvasDecal('mat_bounty_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8D6B3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3B2414';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('CROWN CUSTODY', w * 0.5, 92, w - 64);
        ctx.fillStyle = '#8C2D2D';
        ctx.fillRect(46, 114, w - 92, 10);
        ctx.fillStyle = '#2A1D15';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('WARDEN ESCORT UNIT IV', w * 0.5, 174, w - 64);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, 290, 74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#8C2D2D';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('NO. 04', w * 0.5, 304, 128);
        ctx.fillStyle = '#3B2414';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('HIGH SECURITY TRANSPORT', w * 0.5, 428, w - 64);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02, transparent: false });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.banner;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B152';
        ctx.lineWidth = 28;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E0B152';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.68, h * 0.36);
        ctx.lineTo(w * 0.62, h * 0.72);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.lineTo(w * 0.38, h * 0.72);
        ctx.lineTo(w * 0.32, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2B3038';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('WARDEN', w * 0.5, h * 0.54, w * 0.52);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironwood_guard;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wagon_dark_wood) matByName.mat_wagon_dark_wood.color.set(p.darkWood);
        if (matByName.mat_wagon_iron) matByName.mat_wagon_iron.color.set(p.iron);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
        if (matByName.mat_wagon_leather) matByName.mat_wagon_leather.color.set(p.leather);
        if (matByName.mat_wagon_banner) matByName.mat_wagon_banner.color.set(p.banner);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gx);
            setDayEmissive(matByName.mat_lantern_glow, gx, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, gx, 1.65);
        }
    });

    // ---- 1. Single-Root Kinematic Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Main Oak Deck & Longitudinal Undercarriage Rails
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedThick, L.bedL, 0.022 * S, 2, 2.4));
    const deckMesh = markNamedPart(makeMesh('wagon_deck_base', deckGeo, matWood));
    deckMesh.position.set(0, L.bedY, 0);
    chassisPivot.add(deckMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_beam_${tag}`, makeRoundedBox(0.11 * S, 0.12 * S, L.bedL * 0.94, 0.016 * S, 2, 2.5), matDarkWood);
        rail.position.set(sgn * (L.bedHalfW - 0.18 * S), L.bedY - 0.10 * S, 0);
        const rubRail = makeMesh(`deck_rub_rail_${tag}`, makeRoundedBox(0.032 * S, 0.068 * S, L.bedL * 0.98, 0.008 * S, 1, 2.5), matIron);
        rubRail.position.set(sgn * (L.bedHalfW + 0.010 * S), L.bedY + 0.01 * S, 0);
        chassisPivot.add(rail, rubRail);
    }

    for (const [bTag, zPos] of [['front', L.frontAxleZ], ['mid', 0], ['rear', L.rearAxleZ]]) {
        const bolster = makeMesh(`cross_bolster_${bTag}`, makeRoundedBox(L.bedW * 0.92, 0.11 * S, 0.14 * S, 0.014 * S, 2, 2.5), matDarkWood);
        bolster.position.set(0, L.bedY - 0.13 * S, zPos);
        chassisPivot.add(bolster);
    }

    // Front Fifth-Wheel Turntable Ring
    const turnGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.34 * S, 0.045 * S], [0, 0.045 * S]], lodSeg(16, 12));
    const turntable = makeMesh('front_turntable_ring', turnGeo, matIron);
    turntable.position.set(0, L.bedY - 0.21 * S, L.frontAxleZ);
    chassisPivot.add(turntable);

    // Axles & Curved Leaf Springs
    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matIron, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.bedHalfW - 0.18 * S);
            const springPts = [
                [sx, L.bedY - 0.12 * S, zPos - 0.34 * S],
                [sx, L.rWheel + 0.02 * S, zPos],
                [sx, L.bedY - 0.12 * S, zPos + 0.34 * S]
            ];
            const springGeo = makeTaperedTube(springPts, [0.024 * S, 0.032 * S, 0.024 * S], lodSeg(10, 6), 6, { profile: 'strap', aspect: 0.55, capEnds: true });
            chassisPivot.add(makeMesh(`leaf_spring_${axleTag}${side}`, springGeo, matIron));
        }
    }

    // ---- 2. Spoked Wooden Wagon Wheels (4x, Steerable Front) ----
    const wheelRimGeo = makeLatheProfile([
        [L.rWheel - 0.065 * S, -L.tireW * 0.48],
        [L.rWheel - 0.016 * S, -L.tireW * 0.48],
        [L.rWheel - 0.016 * S, L.tireW * 0.48],
        [L.rWheel - 0.065 * S, L.tireW * 0.48],
        [L.rWheel - 0.065 * S, -L.tireW * 0.48]
    ], lodSeg(20, 14));
    wheelRimGeo.rotateZ(Math.PI * 0.5);

    const ironTireGeo = makeLatheProfile([
        [L.rWheel - 0.018 * S, -L.tireW * 0.52],
        [L.rWheel, -L.tireW * 0.50],
        [L.rWheel, L.tireW * 0.50],
        [L.rWheel - 0.018 * S, L.tireW * 0.52],
        [L.rWheel - 0.018 * S, -L.tireW * 0.52]
    ], lodSeg(20, 14));
    ironTireGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.11 * S], [0.095 * S, -0.11 * S], [L.rHub, -0.04 * S],
        [L.rHub, 0.04 * S], [0.092 * S, 0.11 * S], [0, 0.11 * S]
    ], lodSeg(12, 8));
    hubGeo.rotateZ(Math.PI * 0.5);

    const capGeo = makeLatheProfile([
        [0, 0.095 * S], [0.056 * S, 0.095 * S], [0.046 * S, 0.145 * S], [0, 0.155 * S]
    ], lodSeg(10, 6));
    capGeo.rotateZ(Math.PI * 0.5);

    const spokeCount = 10;
    const buildWagonWheel = (wName, parentPivot, sgn) => {
        const wGroup = makeGroup(`${wName}_geo`);
        wGroup.add(makeMesh(`${wName}_felloe`, wheelRimGeo, matWheelWood));
        wGroup.add(makeMesh(`${wName}_tire`, ironTireGeo, matWheelIron));
        wGroup.add(makeMesh(`${wName}_hub`, hubGeo, matWheelWood));
        const cap = makeMesh(`${wName}_cap`, capGeo, matWheelBrass);
        if (sgn < 0) cap.rotation.y = Math.PI;
        wGroup.add(cap);
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const cy = Math.cos(ang);
            const cz = Math.sin(ang);
            makeStrutBetween(
                `${wName}_spoke_${i}`,
                [0, cy * (L.rHub * 0.72), cz * (L.rHub * 0.72)],
                [0, cy * (L.rWheel - 0.045 * S), cz * (L.rWheel - 0.045 * S)],
                [0.022 * S, 0.017 * S],
                matWheelWood,
                { embed: 0.012 * S, radialSeg: 6, parent: wGroup }
            );
        }
        parentPivot.add(wGroup);
    };

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }));
            buildWagonWheel(`wheel_${axleTag}${side}`, wPivot, sgn);
        }
    }
    wheelRimGeo.dispose();
    ironTireGeo.dispose();
    hubGeo.dispose();
    capGeo.dispose();

    // ---- 3. Front Hitch & Horse Draft Shafts ----
    const hitchPivot = markNamedPart(mountPivotAtLocal('hitch_pivot', chassisPivot, [0, L.bedY - 0.14 * S, L.bedFrontZ - 0.08 * S], {
        role: 'hitch_drawbar', axes: ['x'], limitsDeg: { x: [-18, 18] }
    }));
    const yokeBar = makeMesh('hitch_doubletree', makeRoundedBox(1.06 * S, 0.075 * S, 0.085 * S, 0.014 * S, 2, 2.5), matDarkWood);
    yokeBar.position.set(0, 0, 0.16 * S);
    hitchPivot.add(yokeBar);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const shaftPts = [
            [sgn * 0.42 * S, 0, 0.04 * S],
            [sgn * 0.40 * S, 0.05 * S, L.hitchLen * 0.52],
            [sgn * 0.34 * S, 0.14 * S, L.hitchLen]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.036 * S, 0.031 * S, 0.024 * S], lodSeg(10, 6), 8, { capEnds: true });
        hitchPivot.add(makeMesh(`draft_shaft_${side}`, shaftGeo, matWood));
        const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.010 * S, 6, 10);
        const hitchRing = makeMesh(`hitch_ring_${side}`, ringGeo, matIron);
        hitchRing.position.set(sgn * 0.34 * S, 0.14 * S, L.hitchLen + 0.015 * S);
        hitchPivot.add(hitchRing);
        ringGeo.dispose();
    }

    // ---- 4. Coachman / Driver Box (Front +Z Section) ----
    const seatBoxH = 0.42 * S;
    const seatBox = markNamedPart(makeMesh('driver_bench_box', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.90, seatBoxH, 0.46 * S, 0.02 * S, 2, 2.5)), matDarkWood));
    seatBox.position.set(0, L.bedTopY + seatBoxH * 0.5 - 0.01 * S, L.driverSeatZ);
    const cushion = makeMesh('driver_seat_cushion', makeRoundedBox(L.bedW * 0.84, 0.095 * S, 0.42 * S, 0.028 * S, 2, 2.3), matLeather);
    cushion.position.set(0, L.driverSeatY, L.driverSeatZ);
    const footboard = makeMesh('driver_footboard', makeRoundedBox(L.bedW * 0.88, 0.32 * S, 0.065 * S, 0.014 * S, 2, 2.5), matWood);
    footboard.position.set(0, L.bedTopY + 0.15 * S, L.bedFrontZ - 0.06 * S);
    footboard.rotation.x = 0.24;
    const dashRail = makeMesh('driver_dash_rail', makeRoundedBox(L.bedW * 0.92, 0.042 * S, 0.042 * S, 0.010 * S, 1, 2.5), matIron);
    dashRail.position.set(0, L.bedTopY + 0.32 * S, L.bedFrontZ - 0.02 * S);
    chassisPivot.add(seatBox, cushion, footboard, dashRail);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const armPts = [
            [sgn * L.bedW * 0.43, L.bedTopY + 0.40 * S, L.driverSeatZ - 0.16 * S],
            [sgn * L.bedW * 0.44, L.bedTopY + 0.64 * S, L.driverSeatZ - 0.10 * S],
            [sgn * L.bedW * 0.44, L.bedTopY + 0.64 * S, L.driverSeatZ + 0.14 * S],
            [sgn * L.bedW * 0.43, L.bedTopY + 0.40 * S, L.driverSeatZ + 0.18 * S]
        ];
        chassisPivot.add(makeMesh(`driver_armrest_${side}`, makeTaperedTube(armPts, 0.019 * S, 8, 6, { capEnds: true }), matIron));
    }

    // Driver Handbrake Lever (Right -X side)
    const brakePivot = markNamedPart(mountPivotAtLocal('brake_lever_pivot', chassisPivot, [-(L.bedHalfW + 0.03 * S), L.bedTopY + 0.26 * S, L.driverSeatZ + 0.14 * S], {
        role: 'hand_brake', axes: ['x'], limitsDeg: { x: [-25, 25] }
    }));
    makeStrutBetween('brake_lever_rod', [0, 0, 0], [0, 0.48 * S, 0.12 * S], 0.016 * S, matIron, { parent: brakePivot });
    const brakeGrip = makeMesh('brake_lever_grip', makeRoundedBox(0.042 * S, 0.11 * S, 0.042 * S, 0.012 * S, 1, 2.4), matBrass);
    brakeGrip.position.set(0, 0.49 * S, 0.125 * S);
    brakePivot.add(brakeGrip);

    // Asymmetric Coiled Rope on Left (+X) Footwell
    const ropeCoilGeo = new THREE.TorusGeometry(0.11 * S, 0.028 * S, 7, 14);
    ropeCoilGeo.rotateX(Math.PI * 0.5);
    const ropeCoil = makeMesh('driver_rope_coil', ropeCoilGeo, matRope);
    ropeCoil.position.set(0.46 * S, L.bedTopY + 0.032 * S, L.bedFrontZ - 0.20 * S);
    chassisPivot.add(ropeCoil);
    ropeCoilGeo.dispose();

    // ---- 5. Armored Iron-Barred Prisoner Cage ----
    const cageMidZ = (L.cageFrontZ + L.cageRearZ) * 0.5;
    const postH = L.cageH + 0.02 * S;
    const postY = L.bedTopY + postH * 0.5 - 0.01 * S;

    // 4 Corner Posts + Top Perimeter Header Beams
    for (const [pxTag, sgnX] of [['l', 1], ['r', -1]]) {
        for (const [pzTag, zPos] of [['f', L.cageFrontZ], ['r', L.cageRearZ]]) {
            const post = makeMesh(`cage_post_${pzTag}${pxTag}`, makeRoundedBox(L.rPost * 2, postH, L.rPost * 2, 0.012 * S, 2, 2.5), matIron);
            post.position.set(sgnX * L.cageHalfW, postY, zPos);
            chassisPivot.add(post);
        }
        // Lower Armored Wainscoting Side Panels (Left & Right)
        const sidePanel = markNamedPart(makeMesh(`cage_wainscot_${pxTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.wainscotH, L.cageLen - 0.04 * S, 0.012 * S, 2, 2.5)), matWood));
        sidePanel.position.set(sgnX * L.cageHalfW, L.bedTopY + L.wainscotH * 0.5 - 0.01 * S, cageMidZ);
        const sideIronBand = makeMesh(`cage_mid_band_${pxTag}`, makeRoundedBox(0.082 * S, 0.056 * S, L.cageLen + 0.02 * S, 0.008 * S, 1, 2.5), matIron);
        sideIronBand.position.set(sgnX * L.cageHalfW, L.bedTopY + L.wainscotH + 0.42 * S, cageMidZ);
        const sideHeader = makeMesh(`cage_top_header_${pxTag}`, makeRoundedBox(0.095 * S, 0.092 * S, L.cageLen + 0.06 * S, 0.012 * S, 2, 2.5), matIron);
        sideHeader.position.set(sgnX * L.cageHalfW, L.cageTopY - 0.03 * S, cageMidZ);
        chassisPivot.add(sidePanel, sideIronBand, sideHeader);

        // 6 Vertical Iron Bars per Side
        const sideBarCount = 6;
        for (let i = 1; i <= sideBarCount; i++) {
            const bz = L.cageRearZ + (i / (sideBarCount + 1)) * L.cageLen;
            makeStrutBetween(
                `cage_side_bar_${pxTag}_${i}`,
                [sgnX * L.cageHalfW, L.bedTopY + L.wainscotH - 0.02 * S, bz],
                [sgnX * L.cageHalfW, L.cageTopY - 0.04 * S, bz],
                L.rBar, matIron, { radialSeg: 6, parent: chassisPivot }
            );
        }

        // Interior Prisoner Bench & Wall Shackle Ring
        const bench = makeMesh(`prisoner_bench_${pxTag}`, makeRoundedBox(0.28 * S, 0.055 * S, L.cageLen * 0.78, 0.012 * S, 2, 2.4), matDarkWood);
        bench.position.set(sgnX * (L.cageHalfW - 0.16 * S), L.bedTopY + 0.34 * S, cageMidZ);
        chassisPivot.add(bench);
        const shackleGeo = new THREE.TorusGeometry(0.045 * S, 0.011 * S, 6, 10);
        const shackle = makeMesh(`wall_shackle_${pxTag}`, shackleGeo, matIron);
        shackle.position.set(sgnX * (L.cageHalfW - 0.05 * S), L.bedTopY + 0.62 * S, cageMidZ);
        shackle.rotation.y = Math.PI * 0.5;
        chassisPivot.add(shackle);
        shackleGeo.dispose();
    }

    // Front Bulkhead (Separating Driver & Prisoners) + Heraldry Medallion
    const frontWainscot = makeMesh('cage_front_wainscot', makeRoundedBox(L.cageHalfW * 2 - 0.04 * S, L.wainscotH + 0.24 * S, 0.072 * S, 0.012 * S, 2, 2.5), matWood);
    frontWainscot.position.set(0, L.bedTopY + (L.wainscotH + 0.24 * S) * 0.5 - 0.01 * S, L.cageFrontZ);
    const frontHeader = makeMesh('cage_front_header', makeRoundedBox(L.cageHalfW * 2 + 0.08 * S, 0.096 * S, 0.095 * S, 0.012 * S, 2, 2.5), matIron);
    frontHeader.position.set(0, L.cageTopY - 0.03 * S, L.cageFrontZ);
    chassisPivot.add(frontWainscot, frontHeader);

    for (let i = 1; i <= 4; i++) {
        const bx = -L.cageHalfW + (i / 5) * (L.cageHalfW * 2);
        makeStrutBetween(`cage_front_bar_${i}`, [bx, L.bedTopY + L.wainscotH + 0.20 * S, L.cageFrontZ], [bx, L.cageTopY - 0.04 * S, L.cageFrontZ], L.rBar, matIron, { radialSeg: 6, parent: chassisPivot });
    }

    // Front Crest Shield Plaque (with Circular 512px Decal)
    const crestPlateGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.18 * S, 0.032 * S], [0, 0.032 * S]], lodSeg(16, 12));
    crestPlateGeo.rotateX(Math.PI * 0.5);
    const crestPlate = makeMesh('front_warden_crest', crestPlateGeo, matBrass);
    crestPlate.position.set(0, L.cageTopY - 0.04 * S, L.cageFrontZ + 0.055 * S);
    chassisPivot.add(crestPlate);
    mountSurfaceDecal('decal_front_crest', crestPlate, matCrestDecal, [0.31 * S, 0.31 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S });

    // Asymmetric Left Side Bounty / Custody Placard (512px Decal)
    const bountyBoard = makeMesh('side_custody_placard', makeRoundedBox(0.028 * S, 0.34 * S, 0.44 * S, 0.008 * S, 1, 2.5), matDarkWood);
    bountyBoard.position.set(L.cageHalfW + 0.045 * S, L.bedTopY + L.wainscotH * 0.52, cageMidZ + 0.14 * S);
    chassisPivot.add(bountyBoard);
    mountSurfaceDecal('decal_side_custody', bountyBoard, matBountyDecal, [0.38 * S, 0.29 * S], { face: '+x', shape: 'rect', surfaceOffset: 0.0045 * S });

    // Asymmetric Right Side Shackle Rack
    const rackBar = makeMesh('side_shackle_rack', makeRoundedBox(0.038 * S, 0.045 * S, 0.48 * S, 0.008 * S, 1, 2.5), matIron);
    rackBar.position.set(-(L.cageHalfW + 0.046 * S), L.bedTopY + L.wainscotH * 0.62, cageMidZ - 0.12 * S);
    chassisPivot.add(rackBar);
    const cuffGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 10);
    for (let i = -1; i <= 1; i++) {
        const cuff = makeMesh(`side_cuff_${i + 2}`, cuffGeo, matBrass);
        cuff.position.set(-(L.cageHalfW + 0.062 * S), L.bedTopY + L.wainscotH * 0.62 - 0.055 * S, cageMidZ - 0.12 * S + i * 0.15 * S);
        cuff.rotation.y = Math.PI * 0.5;
        chassisPivot.add(cuff);
    }
    cuffGeo.dispose();

    // ---- 6. Rear Recessed Doorway & Articulated Barred Cell Door ----
    const doorHalfW = L.cageHalfW - 0.22 * S;
    const doorW = doorHalfW * 2;
    const doorH = L.cageH - 0.12 * S;

    // Rear Door Jamb Framing (Left & Right fixed side mullions + top lintel)
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`rear_door_jamb_${side}`, makeRoundedBox(0.18 * S, L.cageH - 0.04 * S, 0.088 * S, 0.012 * S, 2, 2.5), matDarkWood);
        jamb.position.set(sgn * (L.cageHalfW - 0.11 * S), L.bedTopY + (L.cageH - 0.04 * S) * 0.5 - 0.01 * S, L.cageRearZ);
        chassisPivot.add(jamb);
    }
    const rearLintel = makeMesh('rear_door_lintel', makeRoundedBox(L.cageHalfW * 2 + 0.08 * S, 0.11 * S, 0.098 * S, 0.012 * S, 2, 2.5), matIron);
    rearLintel.position.set(0, L.cageTopY - 0.04 * S, L.cageRearZ);
    chassisPivot.add(rearLintel);

    // Rear Boarding Step
    const stepY = L.bedY - 0.24 * S;
    const stepZ = L.bedRearZ - 0.18 * S;
    const rearStep = makeMesh('rear_boarding_step', makeRoundedBox(0.76 * S, 0.052 * S, 0.20 * S, 0.010 * S, 2, 2.5), matDarkWood);
    rearStep.position.set(0, stepY, stepZ);
    chassisPivot.add(rearStep);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_step_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.30 * S, L.bedY - 0.02 * S, L.bedRearZ + 0.04 * S], [sgn * 0.30 * S, stepY, stepZ], 0.018 * S, matIron, { parent: chassisPivot });
    }

    // Articulated Rear Cell Door (Hinge on Left +X jamb; negative Y rotation swings outward toward -Z)
    const doorRearPivot = markNamedPart(mountPivotAtLocal('door_rear_pivot', chassisPivot, [doorHalfW, L.bedTopY + 0.02 * S, L.cageRearZ], {
        role: 'door_hinge', axes: ['y'], limitsDeg: { y: [-115, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOpenRad = -openAmount * (105 * Math.PI / 180);
    const doorHost = makeOffsetGroup(doorRearPivot, 'door_rear_offset', { rot: [0, doorOpenRad, 0] });

    const doorFrameThick = 0.062 * S;
    const doorKick = makeMesh('rear_door_kickplate', makeRoundedBox(doorW - 0.02 * S, L.wainscotH - 0.04 * S, doorFrameThick, 0.010 * S, 2, 2.5), matWood);
    doorKick.position.set(-doorHalfW, (L.wainscotH - 0.04 * S) * 0.5, 0);
    const doorStileL = makeMesh('rear_door_stile_l', makeRoundedBox(0.058 * S, doorH, doorFrameThick + 0.012 * S, 0.010 * S, 1, 2.5), matIron);
    doorStileL.position.set(-0.03 * S, doorH * 0.5, 0);
    const doorStileR = makeMesh('rear_door_stile_r', makeRoundedBox(0.058 * S, doorH, doorFrameThick + 0.012 * S, 0.010 * S, 1, 2.5), matIron);
    doorStileR.position.set(-doorW + 0.03 * S, doorH * 0.5, 0);
    const doorTopRail = makeMesh('rear_door_top_rail', makeRoundedBox(doorW, 0.068 * S, doorFrameThick + 0.012 * S, 0.010 * S, 1, 2.5), matIron);
    doorTopRail.position.set(-doorHalfW, doorH - 0.034 * S, 0);
    const doorMidRail = makeMesh('rear_door_mid_rail', makeRoundedBox(doorW - 0.02 * S, 0.056 * S, doorFrameThick + 0.014 * S, 0.008 * S, 1, 2.5), matIron);
    doorMidRail.position.set(-doorHalfW, L.wainscotH + 0.36 * S, 0);
    doorHost.add(doorKick, doorStileL, doorStileR, doorTopRail, doorMidRail);

    for (let i = 1; i <= 3; i++) {
        const bx = -(i / 4) * doorW;
        makeStrutBetween(`rear_door_bar_${i}`, [bx, L.wainscotH - 0.04 * S, 0], [bx, doorH - 0.04 * S, 0], L.rBar, matIron, { radialSeg: 6, parent: doorHost });
    }

    // Oversized Brass Padlock & Sliding Bolt on Rear Door
    const lockPlate = makeMesh('rear_door_lockplate', makeRoundedBox(0.14 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.5), matIron);
    lockPlate.position.set(-doorW + 0.08 * S, L.wainscotH + 0.36 * S, -0.045 * S);
    const padlockBody = makeMesh('rear_door_padlock', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.12 * S, 0.048 * S, 0.016 * S, 2, 2.3)), matBrass);
    padlockBody.position.set(-doorW + 0.08 * S, L.wainscotH + 0.25 * S, -0.065 * S);
    const shackleArchGeo = new THREE.TorusGeometry(0.034 * S, 0.010 * S, 6, 10, Math.PI);
    const padlockShackle = makeMesh('rear_door_padlock_shackle', shackleArchGeo, matIron);
    padlockShackle.position.set(-doorW + 0.08 * S, L.wainscotH + 0.31 * S, -0.065 * S);
    doorHost.add(lockPlate, padlockBody, padlockShackle);
    shackleArchGeo.dispose();

    // ---- 7. Structure Knob: Vaulted Roof Canopy vs Open-Top Barred Ceiling ----
    if (hasRoofCanopy) {
        const archPts = [];
        const archSegs = 12;
        const rHalfW = L.cageHalfW + L.roofOverhang;
        for (let i = 0; i <= archSegs; i++) {
            const t = i / archSegs;
            const x = -rHalfW + t * rHalfW * 2;
            const y = Math.sin(t * Math.PI) * L.roofArchH;
            archPts.push([x, y]);
        }
        for (let i = archSegs; i >= 0; i--) {
            const t = i / archSegs;
            const x = -rHalfW + t * rHalfW * 2;
            const y = Math.sin(t * Math.PI) * L.roofArchH - 0.075 * S;
            archPts.push([x, y]);
        }
        const roofLen = L.cageLen + 0.28 * S;
        const roofGeo = makeBeveledExtrude(archPts, roofLen, 0.012 * S, { axis: 'z', bevelSegments: 2 });
        const roofShell = markNamedPart(makeMesh('wagon_vaulted_roof', roofGeo, matDarkWood));
        roofShell.position.set(0, L.cageTopY + 0.035 * S, cageMidZ + 0.04 * S);
        chassisPivot.add(roofShell);

        // 4 Proud Iron Arch Ribs
        for (let i = 0; i < 4; i++) {
            const rz = L.cageRearZ - 0.04 * S + (i / 3) * (L.cageLen + 0.12 * S);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const rx = -(rHalfW + 0.012 * S) + t * (rHalfW + 0.012 * S) * 2;
                const ry = L.cageTopY + 0.042 * S + Math.sin(t * Math.PI) * (L.roofArchH + 0.015 * S);
                ribPts.push([rx, ry, rz]);
            }
            chassisPivot.add(makeMesh(`roof_iron_rib_${i + 1}`, makeTaperedTube(ribPts, 0.022 * S, 10, 6, { capEnds: true }), matIron));
        }

        // Top-Down Detail: Central Barred Roof Vent + Asymmetric Roof Supply Chest
        const ventFrame = makeMesh('roof_vent_frame', makeRoundedBox(0.46 * S, 0.075 * S, 0.50 * S, 0.012 * S, 2, 2.5), matIron);
        ventFrame.position.set(0, L.cageTopY + L.roofArchH + 0.035 * S, cageMidZ + 0.18 * S);
        chassisPivot.add(ventFrame);

        const roofChest = makeMesh('roof_guard_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.24 * S, 0.36 * S, 0.020 * S, 2, 2.4)), matWood);
        roofChest.position.set(0.22 * S, L.cageTopY + L.roofArchH + 0.095 * S, cageMidZ - 0.42 * S);
        roofChest.rotation.y = 0.08;
        const chestBand = makeMesh('roof_chest_band', makeRoundedBox(0.52 * S, 0.25 * S, 0.055 * S, 0.008 * S, 1, 2.5), matBrass);
        chestBand.position.copy(roofChest.position);
        chestBand.rotation.copy(roofChest.rotation);
        chassisPivot.add(roofChest, chestBand);
    } else {
        // Open-Top Barred Ceiling Grid (Distinct Silhouette)
        for (let i = 1; i <= 5; i++) {
            const tz = L.cageRearZ + (i / 6) * L.cageLen;
            makeStrutBetween(`cage_top_crossbar_${i}`, [-L.cageHalfW, L.cageTopY - 0.02 * S, tz], [L.cageHalfW, L.cageTopY - 0.02 * S, tz], L.rBar, matIron, { radialSeg: 6, parent: chassisPivot });
        }
        makeStrutBetween('cage_top_spine', [0, L.cageTopY - 0.005 * S, L.cageRearZ], [0, L.cageTopY - 0.005 * S, L.cageFrontZ], 0.028 * S, matIron, { radialSeg: 6, parent: chassisPivot });
    }

    // ---- 8. Wrought-Iron Guard Lanterns (Front L/R + Rear Right) ----
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.058 * S, 0.052 * S], [0.020 * S, 0.085 * S], [0, 0.092 * S]], 6);
    const lanternBaseGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.072 * S, 0.028 * S], [0, 0.028 * S]], 6);
    const lanternGlassGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.064 * S, 0.13 * S], [0, 0.13 * S]], 6);
    const lanternCoreGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.015 * S], [0.018 * S, 0.072 * S], [0, 0.092 * S]], 6);

    const mountLantern = (tag, anchorPos, lanternPos) => {
        makeStrutBetween(`lantern_bracket_${tag}`, anchorPos, [lanternPos[0], lanternPos[1] + 0.095 * S, lanternPos[2]], 0.013 * S, matIron, { parent: chassisPivot });
        const grp = makeGroup(`guard_lantern_${tag}`);
        grp.position.set(lanternPos[0], lanternPos[1], lanternPos[2]);
        const base = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron);
        base.position.y = -0.095 * S;
        const cap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
        cap.position.y = 0.055 * S;
        const glass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
        glass.position.y = -0.070 * S;
        const core = makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false);
        core.position.y = -0.055 * S;
        grp.add(base, cap, glass, core);
        chassisPivot.add(grp);
    };

    mountLantern('fl', [L.cageHalfW, L.cageTopY - 0.16 * S, L.cageFrontZ], [L.cageHalfW + 0.16 * S, L.cageTopY - 0.24 * S, L.cageFrontZ + 0.10 * S]);
    mountLantern('fr', [-L.cageHalfW, L.cageTopY - 0.16 * S, L.cageFrontZ], [-(L.cageHalfW + 0.16 * S), L.cageTopY - 0.24 * S, L.cageFrontZ + 0.10 * S]);
    mountLantern('rr', [-L.cageHalfW, L.cageTopY - 0.18 * S, L.cageRearZ], [-(L.cageHalfW + 0.14 * S), L.cageTopY - 0.26 * S, L.cageRearZ - 0.10 * S]);

    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.driverSeatY + 0.05 * S, L.driverSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', chassisPivot, [0, L.bedTopY + 0.34 * S, L.bedFrontZ - 0.02 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('passenger_seat_1', chassisPivot, [L.cageHalfW - 0.16 * S, L.bedTopY + 0.38 * S, cageMidZ], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-(L.cageHalfW - 0.16 * S), L.bedTopY + 0.38 * S, cageMidZ], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    const topColY = L.cageTopY + (hasRoofCanopy ? L.roofArchH + 0.10 * S : 0.04 * S);
    addCollider({
        name: 'col_wagon_body', type: 'box', parentNode: chassisPivot,
        center: [0, topColY * 0.5, 0],
        halfExtents: [L.trackHalfW + L.tireW * 0.5, topColY * 0.5, L.bedL * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_hitch_shafts', type: 'box', parentNode: hitchPivot,
        center: [0, 0.07 * S, L.hitchLen * 0.5],
        halfExtents: [0.46 * S, 0.12 * S, L.hitchLen * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_rear_door', type: 'box', parentNode: doorHost,
        center: [-doorHalfW, doorH * 0.5, 0],
        halfExtents: [doorHalfW, doorH * 0.5, 0.06 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}