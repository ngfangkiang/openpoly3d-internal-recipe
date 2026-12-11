// Asset: candy_swirl_coupe | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero candy racer
export const meta = {
    id: 'candy_swirl_coupe',
    name: 'Candy Swirl Coupe',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'car', 'candy', 'racer', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_glaze', options: ['strawberry_glaze', 'mint_choco', 'blueberry_pop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.92, min: 3.60, max: 4.24, step: 0.16 },
        roofStyle: { type: 'select', group: 'structure', default: 'duo_hero', options: ['duo_hero', 'lollipop', 'spoiler_gt'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Sugar Hero', values: { colorway: 'strawberry_glaze', accentColor: '', chassisLength: 3.92, roofStyle: 'duo_hero', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint GT', values: { colorway: 'mint_choco', accentColor: '', chassisLength: 3.60, roofStyle: 'spoiler_gt', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Parlor Open', values: { colorway: 'strawberry_glaze', accentColor: '#FFD166', chassisLength: 4.24, roofStyle: 'duo_hero', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Neon Sugar Night', values: { colorway: 'blueberry_pop', accentColor: '#00E5FF', chassisLength: 3.92, roofStyle: 'lollipop', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blueberry Aero Open', values: { colorway: 'blueberry_pop', accentColor: '#FF5CA8', chassisLength: 4.08, roofStyle: 'spoiler_gt', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_rainbow_track', 'gingerbread_pit_stop', 'sugar_racer_driver', 'peppermint_boost_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_glaze', 'mint_choco', 'blueberry_pop'], 'strawberry_glaze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.60, 4.24, 3.92);
    const roofStyle = pick(options.roofStyle, ['duo_hero', 'lollipop', 'spoiler_gt'], 'duo_hero');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, roofStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_glaze: {
            body: '#FF6B9D', frosting: '#FFF6E5', wafer: '#D99B52', dark: '#4A2C2A',
            rim: '#FFD166', caliper: '#FF3B6B', swirl: '#FF3B6B', gumdrop: '#72EFDD', light: '#FF9E2C'
        },
        mint_choco: {
            body: '#5CE1B8', frosting: '#FFF6E5', wafer: '#C78A47', dark: '#3B2320',
            rim: '#E8B949', caliper: '#FF6B9D', swirl: '#2EC4B6', gumdrop: '#FF6B9D', light: '#00E5FF'
        },
        blueberry_pop: {
            body: '#4C7DF0', frosting: '#FFE66D', wafer: '#D49A5A', dark: '#2C254A',
            rim: '#D6E4F0', caliper: '#FF5CA8', swirl: '#FF5CA8', gumdrop: '#FFE66D', light: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_glaze;
    const lightHex = resolveHex(accentColor, pal.light);
    const hasLollipop = roofStyle === 'duo_hero' || roofStyle === 'lollipop';
    const hasSpoiler = roofStyle === 'duo_hero' || roofStyle === 'spoiler_gt';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.88 * S,
        roofY: 1.60 * S,
        rWheel: 0.40 * S,
        tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.64 * S,
        doorRearZ: -0.26 * S,
        rLollipop: 0.30 * S,
        rStick: 0.036 * S,
        rGumdrop: 0.11 * S,
        hasLollipop: hasLollipop ? 1 : 0,
        hasSpoiler: hasSpoiler ? 1 : 0
    });

    const matBody = makeMat('mat_candy_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.10,
        hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08
    });
    const matFrosting = makeMat('mat_candy_frosting', 'secondary_trim', {
        color: pal.frosting, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matWafer = makeMat('mat_candy_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.74, metalness: 0.02, microKind: 'woven_basket'
    });
    const matDark = makeMat('mat_candy_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.05, microKind: 'leather'
    });
    const matTire = makeMat('mat_candy_tire', 'secondary_trim', {
        color: '#2A1D1B', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_candy_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_candy_rotor', 'metal_hardware', {
        color: '#8A94A0', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_candy_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_candy_chrome', 'metal_hardware', {
        color: '#E6EFF8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGumdrop = makeMat('mat_candy_gumdrop', 'cloth_accent', {
        color: pal.gumdrop, roughness: 0.28, metalness: 0.06, hdrClearcoat: 0.65
    });
    const matGlass = makeMat('mat_candy_glass', 'glass_clear', {
        color: '#A5E3FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_candy_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_candy_taillight', 'emissive_core', {
        color: '#FF2A55', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A55', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A55', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A55', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalRes = roleProfile.decalRes || 512;
    const matSwirlDecal = makeCanvasDecal('decal_lollipop_swirl', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.fillStyle = pal.frosting;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.swirl;
        ctx.lineWidth = w * 0.078;
        ctx.lineCap = 'round';
        for (let arm = 0; arm < 3; arm++) {
            const baseAng = (arm * Math.PI * 2) / 3;
            ctx.beginPath();
            for (let i = 0; i <= 48; i++) {
                const t = i / 48;
                const ang = baseAng + t * Math.PI * 2.15;
                const rad = t * rMax * 0.90;
                const px = cx + Math.cos(ang) * rad;
                const py = cy + Math.sin(ang) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
        }
        ctx.strokeStyle = pal.body;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: decalRes, height: decalRes, clipCircle: true, roughness: 0.22, metalness: 0.04 });

    const matHoodBadge = makeCanvasDecal('decal_hood_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.frosting;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.swirl;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.dark;
        ctx.font = `900 ${Math.round(w * 0.36)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', cx, cy + h * 0.03, w * 0.68);
    }, { width: decalRes, height: decalRes, clipCircle: true, roughness: 0.26, metalness: 0.06 });

    const matPlateDecal = makeCanvasDecal('decal_candy_plate', (ctx, w, h) => {
        ctx.fillStyle = pal.frosting;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.swirl;
        ctx.lineWidth = h * 0.12;
        ctx.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
        ctx.fillStyle = pal.dark;
        ctx.font = `900 ${Math.round(h * 0.48)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SW33T', w * 0.5, h * 0.54, w * 0.80);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_glaze;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_candy_body) matByName.mat_candy_body.color.set(p.body);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_dark) matByName.mat_candy_dark.color.set(p.dark);
        if (matByName.mat_candy_rim) matByName.mat_candy_rim.color.set(p.rim);
        if (matByName.mat_candy_caliper) matByName.mat_candy_caliper.color.set(p.caliper);
        if (matByName.mat_candy_gumdrop) matByName.mat_candy_gumdrop.color.set(p.gumdrop);
        if (matByName.mat_candy_light) {
            matByName.mat_candy_light.color.set(lx);
            setDayEmissive(matByName.mat_candy_light, lx, 0.28);
            setNightEmissive(matByName.mat_candy_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('candy_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const splitter = makeMesh('front_wafer_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.072 * S, 0.26 * S, 0.018 * S, 2, 2.5)), matWafer);
    splitter.position.set(0, L.groundClearance + 0.028 * S, L.length * 0.5 - 0.03 * S);
    const grille = makeMesh('front_choco_grille', makeRecessedPanel(L.width * 0.54, 0.22 * S, 0.08 * S, 0.026 * S, 0.044 * S, 0.010 * S), matDark);
    grille.position.set(0, L.groundClearance + 0.26 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(splitter, grille);

    for (const xOff of [-0.28 * S, 0, 0.28 * S]) {
        const slat = makeMesh(`grille_wafer_slat_${xOff > 0 ? 'l' : xOff < 0 ? 'r' : 'c'}`, makeRoundedBox(0.036 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.4), matFrosting);
        slat.position.set(xOff, L.groundClearance + 0.26 * S, L.length * 0.5 + 0.008 * S);
        chassisPivot.add(slat);
    }

    const hoodFrosting = makeMesh('hood_frosting_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.70, 0.046 * S, 0.72 * S, 0.018 * S, 2, 2.4)), matFrosting);
    hoodFrosting.position.set(0, L.beltlineY - 0.012 * S, L.length * 0.30);
    const hoodScoop = makeMesh('hood_candy_scoop_l', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.105 * S, 0.54 * S, 0.024 * S, 2, 2.4, 0.84)), matGumdrop);
    hoodScoop.position.set(0.34 * S, L.beltlineY + 0.048 * S, L.length * 0.25);
    const hoodScoopMouth = makeMesh('hood_scoop_mouth_l', makeRecessedPanel(0.24 * S, 0.068 * S, 0.04 * S, 0.014 * S, 0.022 * S, 0.006 * S), matDark);
    hoodScoopMouth.position.set(0.34 * S, L.beltlineY + 0.048 * S, L.length * 0.25 + 0.26 * S);
    const hoodBadgePlate = makeMesh('hood_badge_plate', makeLatheProfile([[0, 0], [0.21 * S, 0], [0.21 * S, 0.018 * S], [0.19 * S, 0.024 * S], [0, 0.024 * S]], 20), matChrome);
    hoodBadgePlate.position.set(-0.22 * S, L.beltlineY + 0.004 * S, L.length * 0.32);
    chassisPivot.add(hoodFrosting, hoodScoop, hoodScoopMouth, hoodBadgePlate);
    mountSurfaceDecal('hood_badge_decal', hoodBadgePlate, matHoodBadge, [0.36 * S, 0.36 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const beadGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.012 * S], [0.052 * S, 0.036 * S], [0.032 * S, 0.054 * S], [0, 0.058 * S]], 12);
    for (const [idx, bx] of [-0.46 * S, 0, 0.46 * S].entries()) {
        const bead = makeMesh(`hood_sugar_bead_${idx}`, beadGeo, idx === 1 ? matGumdrop : matFrosting);
        bead.position.set(bx, L.beltlineY + 0.002 * S, L.length * 0.43);
        chassisPivot.add(bead);
    }
    beadGeo.dispose();

    const diffuser = makeMesh('rear_wafer_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.14 * S, 0.19 * S, 0.018 * S, 2, 2.5)), matWafer);
    diffuser.position.set(0, L.groundClearance + 0.072 * S, -L.length * 0.5 + 0.02 * S);
    const rearFrosting = makeMesh('rear_bumper_frosting', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.068 * S, 0.12 * S, 0.020 * S, 2, 2.4)), matFrosting);
    rearFrosting.position.set(0, L.groundClearance + 0.18 * S, -L.length * 0.5 - 0.008 * S);
    const rearPlateBacking = makeMesh('rear_plate_backing', makeRoundedBox(0.46 * S, 0.17 * S, 0.026 * S, 0.008 * S, 1, 2.4), matChrome);
    rearPlateBacking.position.set(0, L.groundClearance + 0.34 * S, -L.length * 0.5 - 0.012 * S);
    chassisPivot.add(diffuser, rearFrosting, rearPlateBacking);
    mountSurfaceDecal('rear_license_plate', rearPlateBacking, matPlateDecal, [0.42 * S, 0.145 * S], { face: '-z', shape: 'rect', surfaceOffset: 0.0045 });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.02 * S], [0.052 * S, 0.18 * S], [0.036 * S, 0.18 * S], [0.030 * S, 0.05 * S], [0, 0.05 * S]], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipe = makeMesh(`candy_exhaust_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.52 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.06 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('candy_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.24 * S, rearBotZ: -1.16 * S, rearTopZ: -0.82 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matFrosting, trim: matDark, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matFrosting, interior: matDark, glass: matGlass, accent: matChrome });
        buildVehicleSideMirror(side, door, { body: matFrosting, trim: matDark, glass: matGlass }, { scale: S });

        const skirt = makeMesh(`side_wafer_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.095 * S, 1.32 * S, 0.018 * S, 2, 2.4)), matWafer);
        skirt.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.groundClearance + 0.055 * S, 0.02 * S);
        const sideScoop = makeMesh(`side_candy_intake_${side}`, makeRecessedPanel(0.06 * S, 0.20 * S, 0.46 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrosting);
        sideScoop.position.set(sgn * (L.width * 0.5 - 0.006 * S), L.beltlineY - 0.22 * S, -0.58 * S);
        chassisPivot.add(skirt, sideScoop);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matDark, interior: matFrosting, body: matBody, hardware: matChrome });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.20 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.038 * S, 0.010 * S), matFrosting);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.092 * S, 0.028 * S, 0.016 * S, 2, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 + 0.016 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S), matFrosting);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.080 * S, 0.026 * S, 0.012 * S, 2, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const roofFin = makeMesh('roof_candy_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.12 * S, 0.26 * S, 0.018 * S, 2, 2.4, 0.52)), matBody);
    roofFin.position.set(0, L.roofY + 0.052 * S, -0.68 * S);
    chassisPivot.add(roofFin);

    if (hasLollipop) {
        const plinth = makeMesh('roof_frosting_plinth', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.22 * S, 0.045 * S], [0.16 * S, 0.072 * S], [0, 0.076 * S]], 16), matFrosting);
        plinth.position.set(0, L.roofY - 0.012 * S, -0.18 * S);
        const stick = makeMesh('lollipop_stick', makeLatheProfile([[0, 0], [L.rStick, 0], [L.rStick * 0.92, 0.28 * S], [0, 0.28 * S]], 12), matChrome);
        stick.position.set(0, L.roofY + 0.048 * S, -0.18 * S);
        const discGeo = makeLatheProfile([[0, -0.052 * S], [L.rLollipop * 0.88, -0.052 * S], [L.rLollipop, -0.024 * S], [L.rLollipop, 0.024 * S], [L.rLollipop * 0.88, 0.052 * S], [0, 0.052 * S]], 24);
        discGeo.rotateX(Math.PI * 0.5);
        const lollipopDisc = markNamedPart(makeMesh('roof_lollipop_disc', discGeo, matBody));
        lollipopDisc.position.set(0, L.roofY + 0.28 * S + L.rLollipop * 0.82, -0.18 * S);
        discGeo.dispose();

        const gumdropGeo = makeLatheProfile([[0, 0], [L.rGumdrop, 0], [L.rGumdrop * 0.96, 0.055 * S], [L.rGumdrop * 0.66, 0.125 * S], [0, 0.145 * S]], 16);
        const gumdrop = makeMesh('roof_gumdrop_accent_l', gumdropGeo, matGumdrop);
        gumdrop.position.set(0.34 * S, L.roofY - 0.008 * S, -0.08 * S);
        gumdrop.rotation.z = -0.12;
        gumdropGeo.dispose();

        chassisPivot.add(plinth, stick, lollipopDisc, gumdrop);
        mountSurfaceDecal('lollipop_swirl_front', lollipopDisc, matSwirlDecal, [L.rLollipop * 1.72, L.rLollipop * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });
        mountSurfaceDecal('lollipop_swirl_back', lollipopDisc, matSwirlDecal, [L.rLollipop * 1.72, L.rLollipop * 1.72], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });
    }

    if (hasSpoiler) {
        const wingZ = -L.length * 0.5 + 0.22 * S;
        const wingY = L.beltlineY + 0.28 * S;
        const wingBlade = markNamedPart(makeMesh('rear_wafer_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.052 * S, 0.28 * S, 0.016 * S, 2, 2.5)), matWafer));
        wingBlade.position.set(0, wingY, wingZ);
        wingBlade.rotation.x = 0.12;
        chassisPivot.add(wingBlade);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`spoiler_pylon_${tag}`, makeRoundedBox(0.054 * S, 0.30 * S, 0.16 * S, 0.012 * S, 1, 2.4), matFrosting);
            pylon.position.set(sgn * 0.52 * S, wingY - 0.15 * S, wingZ + 0.02 * S);
            const endplate = makeMesh(`spoiler_endplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.18 * S, 0.34 * S, 0.010 * S, 1, 2.4)), matBody);
            endplate.position.set(sgn * (L.width * 0.43 + 0.012 * S), wingY + 0.01 * S, wingZ);
            chassisPivot.add(pylon, endplate);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.045 * S, matDark, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matFrosting);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0.52 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.52 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_candy_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}