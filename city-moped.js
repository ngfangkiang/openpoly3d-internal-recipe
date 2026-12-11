// Asset: city_moped | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Retro City Moped (16A_wheeled_aircraft / wheeled_vehicle)
// Features: Monocoque scooter cowl, articulated front steering fork & fender, quilted saddle, side exhaust, kickstand, optional windscreen & hinged rear delivery crate.

export const meta = {
    id: 'city_moped',
    name: 'Retro City Moped',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_front', 'openable_cargo'],
    sceneTags: ['vehicle', 'moped', 'scooter', 'urban', 'retro', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_riviera', options: ['mint_riviera', 'coral_sunset', 'cobalt_courier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.28, min: 1.16, max: 1.44, step: 0.04 },
        hasRearCrate: { type: 'boolean', group: 'structure', default: true },
        hasWindscreen: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Riviera Classic', values: { colorway: 'mint_riviera', accentColor: '', wheelbase: 1.28, hasRearCrate: true, hasWindscreen: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stripped Runabout', values: { colorway: 'coral_sunset', accentColor: '', wheelbase: 1.16, hasRearCrate: false, hasWindscreen: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Courier Express', values: { colorway: 'cobalt_courier', accentColor: '', wheelbase: 1.44, hasRearCrate: true, hasWindscreen: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Delivery Cruiser', values: { colorway: 'cobalt_courier', accentColor: '#00E5FF', wheelbase: 1.28, hasRearCrate: true, hasWindscreen: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunset Boulevard Tourer', values: { colorway: 'coral_sunset', accentColor: '#FF9E2C', wheelbase: 1.36, hasRearCrate: false, hasWindscreen: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_road', 'street_delivery_kiosk', 'urban_scooter_rider', 'vintage_fuel_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_riviera', 'coral_sunset', 'cobalt_courier'], 'mint_riviera');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 1.16, 1.44, 1.28);
    const hasRearCrate = options.hasRearCrate !== undefined ? Boolean(options.hasRearCrate) : true;
    const hasWindscreen = options.hasWindscreen !== undefined ? Boolean(options.hasWindscreen) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, hasRearCrate, hasWindscreen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_riviera: { body: '#6CC4B2', cream: '#FFF5E1', leather: '#7A4A2B', caliper: '#E63946', crate: '#E8C58E', light: '#FFE599' },
        coral_sunset: { body: '#D9534F', cream: '#FFF6E8', leather: '#4B2E1E', caliper: '#FFBE0B', crate: '#F2E5C6', light: '#FF9E2C' },
        cobalt_courier: { body: '#2F6FD6', cream: '#EEF4FA', leather: '#2C3038', caliper: '#00E5FF', crate: '#D4A24C', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_riviera;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rWheel: 0.27 * S,
        tireW: 0.13 * S,
        frontAxleZ: wheelbase * 0.50 * S,
        rearAxleZ: -wheelbase * 0.50 * S,
        floorY: 0.23 * S,
        floorW: 0.44 * S,
        floorFrontZ: wheelbase * 0.50 * S - 0.30 * S,
        floorRearZ: -wheelbase * 0.50 * S + 0.34 * S,
        headsetY: 0.98 * S,
        headsetZ: wheelbase * 0.50 * S - 0.14 * S,
        seatY: 0.77 * S,
        seatZ: -wheelbase * 0.50 * S + 0.32 * S,
        rearCowlTopY: 0.68 * S,
        rearTailZ: -wheelbase * 0.50 * S - 0.30 * S,
        rackZ: -wheelbase * 0.50 * S - 0.16 * S,
        rackY: 0.74 * S,
        hasRearCrate,
        hasWindscreen
    });

    const matBody = makeMat('mat_moped_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matCream = makeMat('mat_moped_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.36, metalness: 0.05
    });
    const matLeather = makeMat('mat_moped_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matRubber = makeMat('mat_moped_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCrate = makeMat('mat_moped_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matTire = makeMat('mat_moped_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWhitewall = makeMat('mat_moped_whitewall', 'secondary_trim', {
        color: '#F6F0E2', roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_moped_rim', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_moped_rotor', 'metal_hardware', {
        color: '#707884', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_moped_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_moped_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matEngine = makeMat('mat_moped_engine', 'metal_hardware', {
        color: '#4B525D', roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matGlass = makeMat('mat_moped_glass', 'glass_clear', {
        color: '#A8DCF8', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_moped_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_moped_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBlinker = makeMat('mat_moped_blinker', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.2 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.2, nightUseAccent: false
    });

    const matSpeedoDecal = makeCanvasDecal('decal_moped_speedo', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E1';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#2A2F38';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#D93B48' : '#2A2F38';
            ctx.lineWidth = w * 0.022;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * w * 0.30);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.39, cy + Math.sin(ang) * w * 0.39);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D93B48';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.16);
        ctx.stroke();
        ctx.fillStyle = '#2A2F38';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('KM/H', cx, cy + h * 0.26, w * 0.5);
    }, {
        size: 512, clipCircle: true, roughness: 0.24,
        dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFF0C2', nightEmissiveIntensity: 0.85
    });

    const matCrestDecal = makeCanvasDecal('decal_moped_crest', (ctx, w, h) => {
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF5E1';
        ctx.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('50', w * 0.5, h * 0.52, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.26 });

    const matPlateDecal = makeCanvasDecal('decal_moped_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F9F6EE';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, w, h * 0.24);
        ctx.strokeStyle = '#22262E';
        ctx.lineWidth = w * 0.025;
        ctx.strokeRect(w * 0.03, h * 0.04, w * 0.94, h * 0.92);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('CITY-50', w * 0.5, h * 0.18, w * 0.82);
        ctx.fillStyle = '#1D222B';
        ctx.font = `bold ${Math.round(h * 0.44)}px monospace`;
        ctx.fillText('RD-042', w * 0.5, h * 0.74, w * 0.84);
    }, { width: 512, height: 256, transparent: false, roughness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_riviera;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_moped_body) matByName.mat_moped_body.color.set(p.body);
        if (matByName.mat_moped_cream) matByName.mat_moped_cream.color.set(p.cream);
        if (matByName.mat_moped_leather) matByName.mat_moped_leather.color.set(p.leather);
        if (matByName.mat_moped_caliper) matByName.mat_moped_caliper.color.set(p.caliper);
        if (matByName.mat_moped_crate) matByName.mat_moped_crate.color.set(p.crate);
        if (matByName.mat_moped_headlight) {
            matByName.mat_moped_headlight.color.set(lx);
            setDayEmissive(matByName.mat_moped_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_moped_headlight, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    const floorLen = Math.max(0.46 * S, L.floorFrontZ - L.floorRearZ + 0.14 * S);
    const floorCenterZ = (L.floorFrontZ + L.floorRearZ) * 0.5;
    const floorPan = markNamedPart(makeMesh('floorboard_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.floorW, 0.052 * S, floorLen, 0.018 * S, 2, 2.5)), matBody));
    floorPan.position.set(0, L.floorY, floorCenterZ);
    chassisPivot.add(floorPan);

    const tunnelGeo = makeLoftSurface(
        [[0, L.floorY + 0.055 * S, L.floorRearZ - 0.06 * S], [0, L.floorY + 0.06 * S, floorCenterZ], [0, L.floorY + 0.08 * S, L.floorFrontZ + 0.06 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.095 * S, scaleY: 0.065 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.078 * S, scaleY: 0.055 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.090 * S, scaleY: 0.075 * S }
        ],
        { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    chassisPivot.add(makeMesh('center_floor_tunnel', tunnelGeo, matCream));
    tunnelGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 2; i++) {
            const strip = makeMesh(`floor_mat_strip_${tag}${i + 1}`, makeRoundedBox(0.036 * S, 0.014 * S, floorLen * 0.78, 0.005 * S, 1, 2.6), matRubber);
            strip.position.set(sgn * (0.115 + i * 0.058) * S, L.floorY + 0.032 * S, floorCenterZ);
            chassisPivot.add(strip);
        }
        const railGeo = makeTaperedTube(
            [[sgn * (L.floorW * 0.49), L.floorY, L.floorRearZ - 0.02 * S], [sgn * (L.floorW * 0.49), L.floorY, L.floorFrontZ + 0.04 * S]],
            0.011 * S, 8, 8
        );
        chassisPivot.add(makeMesh(`floor_chrome_rail_${tag}`, railGeo, matChrome));
        railGeo.dispose();
    }

    const apronPts = [
        [0, L.floorY + 0.01 * S, L.floorFrontZ + 0.04 * S],
        [0, L.floorY + 0.24 * S, L.floorFrontZ + 0.14 * S],
        [0, L.floorY + 0.50 * S, L.headsetZ + 0.07 * S],
        [0, L.headsetY - 0.09 * S, L.headsetZ + 0.03 * S]
    ];
    const apronGeo = makeLoftSurface(apronPts, [
        { t: 0, profile: 'd_trim', scaleX: 0.23 * S, scaleY: 0.055 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.25 * S, scaleY: 0.072 * S },
        { t: 0.76, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.068 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.13 * S, scaleY: 0.060 * S }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });
    const frontApron = markNamedPart(makeMesh('front_legshield_apron', apronGeo, matBody));
    chassisPivot.add(frontApron);
    apronGeo.dispose();

    const noseTieGeo = makeRoundedBox(0.115 * S, 0.40 * S, 0.065 * S, 0.024 * S, { segments: 2, smoothness: 2.4, taper: 0.72 });
    const noseTie = makeMesh('front_nose_tie', noseTieGeo, matCream);
    noseTie.position.set(0, L.floorY + 0.42 * S, L.headsetZ + 0.11 * S);
    noseTie.rotation.x = -0.22;
    chassisPivot.add(noseTie);
    noseTieGeo.dispose();

    const hornGrille = makeMesh('front_horn_grille', makeRecessedPanel(0.082 * S, 0.12 * S, 0.026 * S, 0.011 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matChrome);
    hornGrille.position.set(0, L.floorY + 0.34 * S, L.headsetZ + 0.155 * S);
    hornGrille.rotation.x = -0.22;
    chassisPivot.add(hornGrille);

    mountSurfaceDecal('front_crest_badge', noseTie, matCrestDecal, [0.066 * S, 0.066 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.10 * S], parent: chassisPivot
    });

    const glovebox = makeMesh('front_glovebox', makeRecessedPanel(0.28 * S, 0.22 * S, 0.08 * S, 0.018 * S, 0.022 * S, 0.007 * S, { upAxis: '-z' }), matCream);
    glovebox.position.set(0, L.floorY + 0.38 * S, L.headsetZ - 0.015 * S);
    glovebox.rotation.x = -0.22;
    chassisPivot.add(glovebox);

    const bagHook = makeMesh('glovebox_bag_hook', makeRoundedBox(0.024 * S, 0.044 * S, 0.030 * S, 0.006 * S, 1, 2.6), matChrome);
    bagHook.position.set(0, L.floorY + 0.50 * S, L.headsetZ - 0.075 * S);
    chassisPivot.add(bagHook);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trimPts = [
            [sgn * 0.22 * S, L.floorY + 0.03 * S, L.floorFrontZ + 0.06 * S],
            [sgn * 0.245 * S, L.floorY + 0.25 * S, L.floorFrontZ + 0.15 * S],
            [sgn * 0.215 * S, L.floorY + 0.51 * S, L.headsetZ + 0.08 * S],
            [sgn * 0.125 * S, L.headsetY - 0.09 * S, L.headsetZ + 0.04 * S]
        ];
        const trimGeo = makeTaperedTube(trimPts, 0.011 * S, 12, 8);
        chassisPivot.add(makeMesh(`apron_chrome_trim_${tag}`, trimGeo, matChrome));
        trimGeo.dispose();

        const fBlinkHousing = makeMesh(`blinker_front_housing_${tag}`, makeRoundedBox(0.056 * S, 0.042 * S, 0.036 * S, 0.012 * S, 1, 2.5), matChrome);
        fBlinkHousing.position.set(sgn * 0.185 * S, L.floorY + 0.44 * S, L.headsetZ + 0.10 * S);
        const fBlinkLens = makeMesh(`blinker_front_lens_${tag}`, makeRoundedBox(0.044 * S, 0.028 * S, 0.020 * S, 0.008 * S, 1, 2.6), matBlinker, false);
        fBlinkLens.position.set(sgn * 0.185 * S, L.floorY + 0.44 * S, L.headsetZ + 0.122 * S);
        chassisPivot.add(fBlinkHousing, fBlinkLens);
    }

    const rearCowlPts = [
        [0, L.floorY + 0.18 * S, L.floorRearZ + 0.08 * S],
        [0, L.rearCowlTopY - 0.10 * S, L.seatZ + 0.08 * S],
        [0, L.rearCowlTopY - 0.02 * S, L.rearAxleZ + 0.04 * S],
        [0, L.rearCowlTopY - 0.05 * S, L.rearAxleZ - 0.14 * S],
        [0, L.rearCowlTopY - 0.14 * S, L.rearTailZ]
    ];
    const rearCowlGeo = makeLoftSurface(rearCowlPts, [
        { t: 0, profile: 'circle', scaleX: 0.16 * S, scaleY: 0.15 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.19 * S },
        { t: 0.56, profile: 'circle', scaleX: 0.24 * S, scaleY: 0.14 * S },
        { t: 0.82, profile: 'circle', scaleX: 0.19 * S, scaleY: 0.12 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.10 * S, scaleY: 0.08 * S }
    ], { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const rearCowl = markNamedPart(makeMesh('rear_monocoque_cowl', rearCowlGeo, matBody));
    chassisPivot.add(rearCowl);
    rearCowlGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekGeo = makeLoftSurface([
            [sgn * 0.16 * S, L.rearCowlTopY - 0.14 * S, L.seatZ + 0.10 * S],
            [sgn * 0.21 * S, L.rearCowlTopY - 0.09 * S, L.rearAxleZ + 0.06 * S],
            [sgn * 0.17 * S, L.rearCowlTopY - 0.11 * S, L.rearAxleZ - 0.16 * S],
            [sgn * 0.09 * S, L.rearCowlTopY - 0.16 * S, L.rearTailZ + 0.03 * S]
        ], [
            { t: 0, profile: 'circle', scaleX: 0.045 * S, scaleY: 0.09 * S },
            { t: 0.42, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.125 * S },
            { t: 0.78, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.105 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.025 * S, scaleY: 0.055 * S }
        ], { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
        chassisPivot.add(makeMesh(`side_cowl_cheek_${tag}`, cheekGeo, matBody));
        cheekGeo.dispose();

        const bumperGeo = makeTaperedTube([
            [sgn * 0.22 * S, L.rearCowlTopY - 0.16 * S, L.seatZ + 0.04 * S],
            [sgn * 0.275 * S, L.rearCowlTopY - 0.12 * S, L.rearAxleZ + 0.04 * S],
            [sgn * 0.23 * S, L.rearCowlTopY - 0.14 * S, L.rearAxleZ - 0.16 * S]
        ], 0.011 * S, 10, 8);
        chassisPivot.add(makeMesh(`side_chrome_guard_${tag}`, bumperGeo, matChrome));
        bumperGeo.dispose();
    }

    const sideVent = makeMesh('engine_cooling_vent_r', makeRecessedPanel(0.028 * S, 0.10 * S, 0.20 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' }), matEngine);
    sideVent.position.set(-0.258 * S, L.rearCowlTopY - 0.11 * S, L.rearAxleZ + 0.04 * S);
    chassisPivot.add(sideVent);

    const saddleBase = makeMesh('saddle_pan', makeRoundedBox(0.30 * S, 0.045 * S, 0.56 * S, 0.016 * S, 2, 2.5), matRubber);
    saddleBase.position.set(0, L.seatY - 0.055 * S, L.seatZ - 0.04 * S);
    const saddleGeo = makeLoftSurface([
        [0, L.seatY - 0.01 * S, L.seatZ + 0.23 * S],
        [0, L.seatY + 0.01 * S, L.seatZ + 0.06 * S],
        [0, L.seatY + 0.025 * S, L.seatZ - 0.14 * S],
        [0, L.seatY + 0.015 * S, L.seatZ - 0.30 * S]
    ], [
        { t: 0, profile: 'd_trim', scaleX: 0.115 * S, scaleY: 0.052 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.155 * S, scaleY: 0.064 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.160 * S, scaleY: 0.068 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.135 * S, scaleY: 0.056 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    const saddleCushion = markNamedPart(makeMesh('saddle_leather_cushion', saddleGeo, matLeather));
    saddleGeo.dispose();
    const passengerStrap = makeMesh('saddle_passenger_strap', makeRoundedBox(0.32 * S, 0.022 * S, 0.042 * S, 0.008 * S, 1, 2.4), matCream);
    passengerStrap.position.set(0, L.seatY + 0.032 * S, L.seatZ - 0.06 * S);
    chassisPivot.add(saddleBase, saddleCushion, passengerStrap);

    const grabRailGeo = makeTaperedTube([
        [0.14 * S, L.seatY - 0.04 * S, L.seatZ - 0.18 * S],
        [0.15 * S, L.seatY - 0.01 * S, L.seatZ - 0.34 * S],
        [0, L.seatY + 0.01 * S, L.seatZ - 0.38 * S],
        [-0.15 * S, L.seatY - 0.01 * S, L.seatZ - 0.34 * S],
        [-0.14 * S, L.seatY - 0.04 * S, L.seatZ - 0.18 * S]
    ], 0.012 * S, 14, 8);
    chassisPivot.add(makeMesh('rear_grab_rail', grabRailGeo, matChrome));
    grabRailGeo.dispose();

    const rearFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.048 * S, 0.044 * S, 6, 14, Math.PI * 0.65);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.rotateX(-Math.PI * 0.12);
    const rearInnerFender = makeMesh('rear_inner_fender', rearFenderGeo, matRubber);
    rearInnerFender.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(rearInnerFender);
    rearFenderGeo.dispose();

    const plateBracket = makeMesh('rear_license_plate', makeRoundedBox(0.17 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5), matRubber);
    plateBracket.position.set(0, L.rWheel + 0.14 * S, L.rearTailZ - 0.01 * S);
    plateBracket.rotation.x = 0.24;
    chassisPivot.add(plateBracket);
    mountSurfaceDecal('rear_plate_decal', plateBracket, matPlateDecal, [0.156 * S, 0.082 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const tailHousing = makeMesh('taillight_housing', makeRoundedBox(0.11 * S, 0.095 * S, 0.075 * S, 0.022 * S, 2, 2.4), matChrome);
    tailHousing.position.set(0, L.rearCowlTopY - 0.13 * S, L.rearTailZ - 0.02 * S);
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.082 * S, 0.068 * S, 0.032 * S, 0.014 * S, 1, 2.5), matTaillight, false);
    tailLens.position.set(0, L.rearCowlTopY - 0.13 * S, L.rearTailZ - 0.052 * S);
    chassisPivot.add(tailHousing, tailLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`blinker_rear_stalk_${tag}`, [sgn * 0.08 * S, L.rearCowlTopY - 0.14 * S, L.rearTailZ + 0.02 * S], [sgn * 0.16 * S, L.rearCowlTopY - 0.14 * S, L.rearTailZ - 0.01 * S], 0.008 * S, matChrome, { parent: chassisPivot });
        const rBlink = makeMesh(`blinker_rear_lens_${tag}`, makeRoundedBox(0.038 * S, 0.038 * S, 0.042 * S, 0.012 * S, 1, 2.5), matBlinker, false);
        rBlink.position.set(sgn * 0.175 * S, L.rearCowlTopY - 0.14 * S, L.rearTailZ - 0.015 * S);
        chassisPivot.add(rBlink);
    }

    const engineCase = markNamedPart(makeMesh('engine_crankcase', makeRoundedBox(0.18 * S, 0.16 * S, 0.28 * S, 0.032 * S, 2, 2.5), matEngine));
    engineCase.position.set(0.03 * S, L.rWheel + 0.05 * S, L.rearAxleZ + 0.26 * S);
    chassisPivot.add(engineCase);

    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`engine_cooling_fin_${i + 1}`, makeRoundedBox(0.14 * S, 0.016 * S, 0.13 * S, 0.004 * S, 1, 2.5), matEngine);
        fin.position.set(0, L.rWheel + 0.14 * S + i * 0.026 * S, L.rearAxleZ + 0.34 * S);
        chassisPivot.add(fin);
    }

    makeStrutBetween('swingarm_l', [0.095 * S, L.rWheel + 0.02 * S, L.rearAxleZ + 0.24 * S], [0.095 * S, L.rWheel, L.rearAxleZ], [0.022 * S, 0.018 * S], matEngine, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('swingarm_r', [-0.095 * S, L.rWheel + 0.02 * S, L.rearAxleZ + 0.24 * S], [-0.095 * S, L.rWheel, L.rearAxleZ], [0.020 * S, 0.016 * S], matEngine, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('rear_axle_shaft', [-0.11 * S, L.rWheel, L.rearAxleZ], [0.11 * S, L.rWheel, L.rearAxleZ], 0.016 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('rear_shock_absorber', [0.10 * S, L.rWheel + 0.03 * S, L.rearAxleZ + 0.03 * S], [0.11 * S, L.rearCowlTopY - 0.14 * S, L.rearAxleZ + 0.12 * S], 0.024 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });

    const exhaustPipeGeo = makeTaperedTube([
        [-0.04 * S, L.rWheel + 0.06 * S, L.rearAxleZ + 0.32 * S],
        [-0.14 * S, L.rWheel - 0.04 * S, L.rearAxleZ + 0.24 * S],
        [-0.155 * S, L.rWheel - 0.02 * S, L.rearAxleZ + 0.08 * S]
    ], 0.018 * S, 12, 8);
    chassisPivot.add(makeMesh('exhaust_header_r', exhaustPipeGeo, matChrome));
    exhaustPipeGeo.dispose();

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0.01 * S], [0.046 * S, 0.07 * S],
        [0.048 * S, 0.30 * S], [0.026 * S, 0.36 * S], [0.018 * S, 0.39 * S], [0, 0.39 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matChrome));
    muffler.position.set(-0.155 * S, L.rWheel - 0.01 * S, L.rearAxleZ + 0.10 * S);
    muffler.rotation.x = 0.08;
    chassisPivot.add(muffler);
    mufflerGeo.dispose();

    const heatShield = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.016 * S, 0.056 * S, 0.20 * S, 0.006 * S, 1, 2.5), matEngine);
    heatShield.position.set(-0.205 * S, L.rWheel + 0.005 * S, L.rearAxleZ - 0.06 * S);
    chassisPivot.add(heatShield);

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.14 * S, L.floorY - 0.03 * S, floorCenterZ - 0.08 * S], {
        role: 'kickstand_hinge', axes: ['z'], limitsDeg: { z: [-42, 0] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_rest_offset', { rot: [0.18, 0, 0.32] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.05 * S, -L.floorY + 0.045 * S, -0.08 * S], 0.011 * S, matEngine, { embed: 0.015 * S, parent: kickstandOffset });
    const standFoot = makeMesh('kickstand_footpad', makeRoundedBox(0.042 * S, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.5), matRubber);
    standFoot.position.set(0.05 * S, -L.floorY + 0.045 * S, -0.08 * S);
    kickstandOffset.add(standFoot);

    if (L.hasRearCrate) {
        const rackPts = [
            [0.14 * S, L.rackY - 0.04 * S, L.seatZ - 0.24 * S],
            [0.15 * S, L.rackY, L.rackZ - 0.16 * S],
            [-0.15 * S, L.rackY, L.rackZ - 0.16 * S],
            [-0.14 * S, L.rackY - 0.04 * S, L.seatZ - 0.24 * S]
        ];
        const rackGeo = makeTaperedTube(rackPts, 0.012 * S, 12, 8);
        chassisPivot.add(makeMesh('rear_luggage_rack', rackGeo, matChrome));
        rackGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rack_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.13 * S, L.rearCowlTopY - 0.10 * S, L.rearTailZ + 0.05 * S], [sgn * 0.145 * S, L.rackY, L.rackZ - 0.12 * S], 0.010 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
        }

        const crateBase = markNamedPart(makeMesh('rear_crate_base', makeRecessedPanel(0.34 * S, 0.22 * S, 0.30 * S, 0.022 * S, 0.14 * S, 0.010 * S, { upAxis: '+y' }), matCrate));
        crateBase.position.set(0, L.rackY + 0.11 * S, L.rackZ - 0.02 * S);
        chassisPivot.add(crateBase);

        const crateLatch = makeMesh('rear_crate_clasp', makeRoundedBox(0.052 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
        crateLatch.position.set(0, L.rackY + 0.19 * S, L.rackZ - 0.176 * S);
        chassisPivot.add(crateLatch);

        const crateLidPivot = markNamedPart(mountPivotAtLocal('crate_lid_pivot', chassisPivot, [0, L.rackY + 0.22 * S, L.rackZ + 0.125 * S], {
            role: 'cargo_lid', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        const crateLid = makeMesh('rear_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.046 * S, 0.32 * S, 0.014 * S, 2, 2.5)), matCream);
        crateLid.position.set(0, 0.022 * S, -0.145 * S);
        const lidHandle = makeMesh('rear_crate_handle', makeRoundedBox(0.095 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4), matChrome);
        lidHandle.position.set(0, 0.052 * S, -0.145 * S);
        crateLidPivot.add(crateLid, lidHandle);
    }

    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headsetY, L.headsetZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const headsetBody = markNamedPart(makeMesh('headset_cowling', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.20 * S, 0.045 * S, 2, 2.4)), matBody));
    headsetBody.position.set(0, 0.02 * S, 0.01 * S);
    steerPivot.add(headsetBody);

    const speedoBezelGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.062 * S, 0.018 * S], [0.054 * S, 0.024 * S], [0, 0.024 * S]], 16);
    const speedoBezel = makeMesh('speedometer_bezel', speedoBezelGeo, matChrome);
    speedoBezel.position.set(0, 0.085 * S, -0.015 * S);
    speedoBezel.rotation.x = -0.32;
    steerPivot.add(speedoBezel);
    speedoBezelGeo.dispose();
    mountSurfaceDecal('speedometer_dial', speedoBezel, matSpeedoDecal, [0.096 * S, 0.096 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: steerPivot
    });

    const hlBucketGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0.01 * S], [0.090 * S, 0.055 * S],
        [0.094 * S, 0.115 * S], [0.088 * S, 0.132 * S], [0, 0.132 * S]
    ], 16);
    hlBucketGeo.rotateX(Math.PI * 0.5);
    const hlBucket = markNamedPart(makeMesh('headlight_bucket', hlBucketGeo, matChrome));
    hlBucket.position.set(0, 0.02 * S, 0.03 * S);
    steerPivot.add(hlBucket);
    hlBucketGeo.dispose();

    const hlCoreGeo = makeLatheProfile([[0, 0], [0.076 * S, 0], [0.078 * S, 0.018 * S], [0.055 * S, 0.026 * S], [0, 0.028 * S]], 14);
    hlCoreGeo.rotateX(Math.PI * 0.5);
    const hlCore = makeMesh('headlight_core', hlCoreGeo, matHeadlight, false);
    hlCore.position.set(0, 0.02 * S, 0.145 * S);
    steerPivot.add(hlCore);
    hlCoreGeo.dispose();

    const hlGlassGeo = makeLatheProfile([[0, 0], [0.084 * S, 0], [0.084 * S, 0.015 * S], [0.055 * S, 0.034 * S], [0, 0.040 * S]], 14);
    hlGlassGeo.rotateX(Math.PI * 0.5);
    const hlGlass = makeMesh('headlight_glass', hlGlassGeo, matGlass, false);
    hlGlass.position.set(0, 0.02 * S, 0.155 * S);
    steerPivot.add(hlGlass);
    hlGlassGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barGeo = makeTaperedTube([
            [sgn * 0.11 * S, 0.025 * S, 0.01 * S],
            [sgn * 0.24 * S, 0.040 * S, -0.02 * S],
            [sgn * 0.35 * S, 0.035 * S, -0.05 * S]
        ], 0.014 * S, 10, 8);
        steerPivot.add(makeMesh(`handlebar_tube_${tag}`, barGeo, matChrome));
        barGeo.dispose();

        const gripGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.021 * S, 0.02 * S], [0.021 * S, 0.11 * S], [0.019 * S, 0.125 * S], [0, 0.125 * S]], 10);
        gripGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matRubber);
        grip.position.set(sgn * 0.24 * S, 0.038 * S, -0.028 * S);
        grip.rotation.y = sgn * 0.24;
        steerPivot.add(grip);
        gripGeo.dispose();

        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matChrome);
        lever.position.set(sgn * 0.28 * S, 0.025 * S, 0.018 * S);
        lever.rotation.y = sgn * 0.15;
        steerPivot.add(lever);

        makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.16 * S, 0.055 * S, 0.01 * S], [sgn * 0.26 * S, 0.21 * S, -0.01 * S], 0.007 * S, matChrome, { embed: 0.012 * S, parent: steerPivot });
        const mirCapGeo = makeLatheProfile([[0, 0], [0.050 * S, 0.008 * S], [0.054 * S, 0.022 * S], [0.048 * S, 0.028 * S], [0, 0.028 * S]], 14);
        mirCapGeo.rotateX(-Math.PI * 0.5);
        const mirCap = makeMesh(`mirror_cap_${tag}`, mirCapGeo, matChrome);
        mirCap.position.set(sgn * 0.275 * S, 0.22 * S, 0.005 * S);
        mirCap.rotation.y = sgn * -0.18;
        steerPivot.add(mirCap);
        mirCapGeo.dispose();
    }

    if (L.hasWindscreen) {
        const wsPane = markNamedPart(makeMesh('front_windscreen', makeCurvedPatch(0.46 * S, 0.36 * S, 0.009 * S, 0.14 * S, 0.02 * S, { segX: 12, segY: 8 }), matGlass, false));
        wsPane.position.set(0, 0.28 * S, 0.08 * S);
        wsPane.rotation.x = -0.22;
        const wsTrim = makeMesh('windscreen_base_trim', makeRoundedBox(0.42 * S, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.5), matChrome);
        wsTrim.position.set(0, 0.115 * S, 0.118 * S);
        steerPivot.add(wsPane, wsTrim);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`windscreen_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.11 * S, 0.04 * S, 0.04 * S], [sgn * 0.14 * S, 0.17 * S, 0.095 * S], 0.008 * S, matChrome, { embed: 0.012 * S, parent: steerPivot });
        }
    }

    const axleRelY = L.rWheel - L.headsetY;
    const axleRelZ = L.frontAxleZ - L.headsetZ;
    const forkCrown = makeMesh('front_fork_crown', makeRoundedBox(0.22 * S, 0.045 * S, 0.085 * S, 0.014 * S, 1, 2.5), matEngine);
    forkCrown.position.set(0, -0.34 * S, axleRelZ * 0.45);
    steerPivot.add(forkCrown);

    makeStrutBetween('steering_stem', [0, 0, 0], [0, -0.36 * S, axleRelZ * 0.48], 0.024 * S, matEngine, { embed: 0.02 * S, parent: steerPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`fork_tube_${tag}`, [sgn * 0.095 * S, -0.34 * S, axleRelZ * 0.45], [sgn * 0.095 * S, axleRelY, axleRelZ], [0.019 * S, 0.016 * S], matChrome, { embed: 0.018 * S, parent: steerPivot });
        const forkLower = makeMesh(`fork_lower_${tag}`, makeRoundedBox(0.036 * S, 0.22 * S, 0.044 * S, 0.012 * S, 1, 2.5), matEngine);
        forkLower.position.set(sgn * 0.095 * S, axleRelY + 0.10 * S, axleRelZ - 0.01 * S);
        steerPivot.add(forkLower);
    }
    makeStrutBetween('front_axle_shaft', [-0.11 * S, axleRelY, axleRelZ], [0.11 * S, axleRelY, axleRelZ], 0.016 * S, matChrome, { parent: steerPivot });

    const frontFenderPts = [];
    for (let i = 0; i <= 6; i++) {
        const ang = -0.35 + (i / 6) * 1.95;
        const rArch = L.rWheel + 0.056 * S;
        frontFenderPts.push([0, axleRelY + Math.sin(ang) * rArch, axleRelZ + Math.cos(ang) * rArch]);
    }
    const frontFenderGeo = makeLoftSurface(frontFenderPts, [
        { t: 0, profile: 'd_trim', scaleX: 0.072 * S, scaleY: 0.026 * S },
        { t: 0.45, profile: 'd_trim', scaleX: 0.098 * S, scaleY: 0.038 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.078 * S, scaleY: 0.028 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    steerPivot.add(markNamedPart(makeMesh('front_mudguard_fender', frontFenderGeo, matBody)));
    frontFenderGeo.dispose();

    const fenderCrest = makeMesh('front_fender_crest', makeRoundedBox(0.022 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.4), matChrome);
    fenderCrest.position.set(0, axleRelY + L.rWheel + 0.095 * S, axleRelZ + 0.05 * S);
    fenderCrest.rotation.x = 0.28;
    steerPivot.add(fenderCrest);

    const whitewallGeo = new THREE.TorusGeometry(L.rWheel * 0.72, 0.024 * S, 6, 18);
    whitewallGeo.rotateY(Math.PI * 0.5);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerPivot, [0, axleRelY, axleRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });
    for (const sgn of [-1, 1]) {
        const ww = makeMesh(`wheel_front_whitewall_${sgn > 0 ? 'l' : 'r'}`, whitewallGeo, matWhitewall);
        ww.position.set(sgn * (L.tireW * 0.46), 0, 0);
        wheelFrontPivot.add(ww);
    }

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW * 1.08, side: 'r', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });
    for (const sgn of [-1, 1]) {
        const ww = makeMesh(`wheel_rear_whitewall_${sgn > 0 ? 'l' : 'r'}`, whitewallGeo, matWhitewall);
        ww.position.set(sgn * (L.tireW * 0.50), 0, 0);
        wheelRearPivot.add(ww);
    }
    whitewallGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.03 * S, L.seatZ + 0.02 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('cargo_slot', chassisPivot, [0, L.rackY + (L.hasRearCrate ? 0.28 : 0.04) * S, L.rackZ - 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('exhaust_fx', chassisPivot, [-0.155 * S, L.rWheel + 0.02 * S, L.rearAxleZ - 0.29 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_moped_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerPivot, { name: 'col_moped_front', type: 'box', parentNode: steerPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}