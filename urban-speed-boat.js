// Asset: urban_speed_boat | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Urban Speed Boat: stepped V-hull runabout, starboard helm MFD, hinged sunpad/bow hatches, twin articulated outboards & optional wake tower.

export const meta = {
    id: 'urban_speed_boat',
    name: 'Urban Speed Boat',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatches', 'marine_propulsion'],
    sceneTags: ['vehicle', 'boat', 'speedboat', 'urban', 'marina', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marina_white', options: ['marina_white', 'racing_crimson', 'harbor_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasWakeTower: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marina White GT', values: { colorway: 'marina_white', accentColor: '', hullLength: 5.2, hasWakeTower: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Runabout', values: { colorway: 'racing_crimson', accentColor: '', hullLength: 4.4, hasWakeTower: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cruiser Open', values: { colorway: 'marina_white', accentColor: '#FF9E2C', hullLength: 6.0, hasWakeTower: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Patrol', values: { colorway: 'harbor_midnight', accentColor: '#00E5FF', hullLength: 5.6, hasWakeTower: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Bow Sport', values: { colorway: 'racing_crimson', accentColor: '#FF9E2C', hullLength: 4.8, hasWakeTower: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_marina_dock_pier', 'harbor_channel_buoy', 'urban_jet_ski', 'marina_boathouse_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marina_white', 'racing_crimson', 'harbor_midnight'], 'marina_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.4, 6.0, 5.2);
    const hasWakeTower = options.hasWakeTower !== undefined ? Boolean(options.hasWakeTower) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasWakeTower, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marina_white: { hull: '#EEF5FB', hullLower: '#203654', trim: '#252A34', cushion: '#F4EDE1', cushionAccent: '#2F6FD6', motor: '#2A303B', light: '#00E5FF' },
        racing_crimson: { hull: '#C93B4B', hullLower: '#1F232A', trim: '#22262E', cushion: '#EDE6DB', cushionAccent: '#C93B4B', motor: '#1E2229', light: '#FF9E2C' },
        harbor_midnight: { hull: '#2B3444', hullLower: '#161B24', trim: '#1B2029', cushion: '#4B5565', cushionAccent: '#00E5FF', motor: '#1A1E26', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.marina_white;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenVal = hullLength * S;
    const halfLVal = lenVal * 0.5;
    const widthVal = 2.18 * S;
    const halfWVal = widthVal * 0.5;
    const cockpitRearZVal = -halfLVal + 1.18 * S;
    const cockpitFrontZVal = halfLVal * 0.30;
    const aftHatchHingeZVal = -halfLVal + 0.24 * S;
    const aftHatchLenVal = Math.max(0.55 * S, (cockpitRearZVal - 0.14 * S) - aftHatchHingeZVal);

    const L = strictLayout({
        S,
        length: lenVal,
        halfL: halfLVal,
        width: widthVal,
        halfW: halfWVal,
        beltlineY: 0.92 * S,
        cockpitFloorY: 0.36 * S,
        cockpitHalfW: 0.78 * S,
        cockpitRearZ: cockpitRearZVal,
        cockpitFrontZ: cockpitFrontZVal,
        aftHatchHingeZ: aftHatchHingeZVal,
        aftHatchLen: aftHatchLenVal,
        bowHatchHingeZ: cockpitFrontZVal + 0.34 * S,
        swimPlatformY: 0.34 * S,
        windshieldTopY: 1.48 * S,
        towerTopY: 2.16 * S,
        outboardZ: -halfLVal - 0.24 * S,
        outboardOffsetX: 0.40 * S,
        rProp: 0.16 * S,
        rArch: 0.036 * S
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.20, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matHullLower = makeMat('mat_boat_lower', 'secondary_trim', {
        color: pal.hullLower, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTeak = makeMat('mat_boat_teak', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matCushion = makeMat('mat_boat_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.64, metalness: 0.02, microKind: 'leather'
    });
    const matCushionAccent = makeMat('mat_boat_cushion_accent', 'cloth_accent', {
        color: pal.cushionAccent, roughness: 0.58, metalness: 0.04, microKind: 'leather'
    });
    const matAluminum = makeMat('mat_boat_aluminum', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_boat_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matProp = makeMat('mat_boat_prop', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matMotor = makeMat('mat_boat_motor', 'secondary_trim', {
        color: pal.motor, roughness: 0.24, metalness: 0.18, hdrClearcoat: 0.72, microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
        color: '#78C2E8', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_boat_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#18E06F', roughness: 0.14, metalness: 0.05,
        emissive: '#18E06F', emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: '#18E06F', dayEmissiveIntensity: 0.25, nightEmissive: '#18E06F', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matNavWhite = makeMat('mat_nav_white', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.20, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_boat_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cushionAccent;
        ctx.beginPath();
        ctx.moveTo(w * 0.04, h * 0.62);
        ctx.lineTo(w * 0.78, h * 0.28);
        ctx.lineTo(w * 0.96, h * 0.36);
        ctx.lineTo(w * 0.20, h * 0.76);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = lightHex;
        ctx.fillRect(w * 0.10, h * 0.78, w * 0.68, h * 0.08);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN GT-07', w * 0.16, h * 0.44, w * 0.62);
    }, { width: 512, height: 128, roughness: 0.26, metalness: 0.12 });

    const matMfdDecal = makeCanvasDecal('mat_boat_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0D1824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.54, h * 0.32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = lightHex;
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('42 KT', w * 0.28, h * 0.60, w * 0.38);
        ctx.fillStyle = '#E6F4FF';
        ctx.textAlign = 'left';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.fillText('HARBOR NAV', w * 0.54, h * 0.32, w * 0.40);
        ctx.fillStyle = '#18E06F';
        ctx.fillText('DEPTH 14.2M', w * 0.54, h * 0.54, w * 0.40);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('RPM 5400 x2', w * 0.54, h * 0.76, w * 0.40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marina_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_lower) matByName.mat_boat_lower.color.set(p.hullLower);
        if (matByName.mat_boat_cushion) matByName.mat_boat_cushion.color.set(p.cushion);
        if (matByName.mat_boat_cushion_accent) matByName.mat_boat_cushion_accent.color.set(p.cushionAccent);
        if (matByName.mat_boat_motor) matByName.mat_boat_motor.color.set(p.motor);
        if (matByName.mat_boat_light) {
            matByName.mat_boat_light.color.set(lx);
            setDayEmissive(matByName.mat_boat_light, lx, 0.28);
            setNightEmissive(matByName.mat_boat_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const zToT = (z) => (z + L.halfL) / L.length;
    const hullStations = [
        { t: zToT(-L.halfL), profile: makeFuselageCockpitSection(L.halfW * 0.90, L.beltlineY - 0.04 * S, null, 0.14 * S, L.cockpitHalfW, { chineY: 0.42 * S, bellyWidthRatio: 0.28, closed: true, crownY: L.beltlineY - 0.01 * S }) },
        { t: zToT(L.cockpitRearZ - 0.08 * S), profile: makeFuselageCockpitSection(L.halfW * 0.98, L.beltlineY, null, 0.08 * S, L.cockpitHalfW, { chineY: 0.40 * S, bellyWidthRatio: 0.20, closed: true, crownY: L.beltlineY + 0.02 * S }) },
        { t: zToT(L.cockpitRearZ), profile: makeFuselageCockpitSection(L.halfW * 0.99, L.beltlineY, L.cockpitFloorY, 0.08 * S, L.cockpitHalfW, { chineY: 0.40 * S, bellyWidthRatio: 0.18 }) },
        { t: zToT(0), profile: makeFuselageCockpitSection(L.halfW, L.beltlineY + 0.02 * S, L.cockpitFloorY, 0.06 * S, L.cockpitHalfW, { chineY: 0.42 * S, bellyWidthRatio: 0.14 }) },
        { t: zToT(L.cockpitFrontZ), profile: makeFuselageCockpitSection(L.halfW * 0.94, L.beltlineY + 0.04 * S, L.cockpitFloorY, 0.08 * S, L.cockpitHalfW * 0.90, { chineY: 0.44 * S, bellyWidthRatio: 0.12 }) },
        { t: zToT(L.cockpitFrontZ + 0.08 * S), profile: makeFuselageCockpitSection(L.halfW * 0.92, L.beltlineY + 0.05 * S, null, 0.09 * S, L.cockpitHalfW * 0.90, { chineY: 0.45 * S, bellyWidthRatio: 0.12, closed: true, crownY: L.beltlineY + 0.11 * S }) },
        { t: zToT(L.halfL * 0.62), profile: makeFuselageCockpitSection(L.halfW * 0.62, L.beltlineY + 0.04 * S, null, 0.18 * S, L.cockpitHalfW * 0.45, { chineY: 0.52 * S, bellyWidthRatio: 0.08, closed: true, crownY: L.beltlineY + 0.09 * S }) },
        { t: zToT(L.halfL * 0.88), profile: makeFuselageCockpitSection(L.halfW * 0.24, L.beltlineY + 0.02 * S, null, 0.36 * S, 0.12 * S, { chineY: 0.64 * S, bellyWidthRatio: 0.05, closed: true, crownY: L.beltlineY + 0.05 * S }) },
        { t: zToT(L.halfL), profile: makeFuselageCockpitSection(0.045 * S, L.beltlineY - 0.01 * S, null, 0.58 * S, 0.02 * S, { chineY: 0.74 * S, bellyWidthRatio: 0.04, closed: true, crownY: L.beltlineY + 0.01 * S }) }
    ];
    const hullGeo = makeLoftSurface([[0, 0, -L.halfL], [0, 0, L.halfL]], hullStations, {
        tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('boat_v_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelSkeg = makeMesh('keel_guard', makeRoundedBox(0.08 * S, 0.09 * S, L.length * 0.62, 0.02 * S, 2, 2.5), matHullLower);
    keelSkeg.position.set(0, 0.06 * S, -0.18 * S);
    chassisPivot.add(keelSkeg);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfW * 0.90, L.beltlineY - 0.04 * S, -L.halfL + 0.02 * S],
            [sgn * L.halfW * 0.99, L.beltlineY, L.cockpitRearZ],
            [sgn * L.halfW * 1.005, L.beltlineY + 0.02 * S, 0],
            [sgn * L.halfW * 0.94, L.beltlineY + 0.04 * S, L.cockpitFrontZ],
            [sgn * L.halfW * 0.63, L.beltlineY + 0.04 * S, L.halfL * 0.62],
            [sgn * L.halfW * 0.25, L.beltlineY + 0.02 * S, L.halfL * 0.88],
            [sgn * 0.03 * S, L.beltlineY - 0.01 * S, L.halfL]
        ];
        const rubRail = makeMesh(`rub_rail_${tag}`, makeTaperedTube(railPts, 0.034 * S, 22, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matTrim);
        const chineStrake = makeMesh(`spray_strake_${tag}`, makeTaperedTube([
            [sgn * L.halfW * 0.88, 0.42 * S, -L.halfL + 0.05 * S],
            [sgn * L.halfW * 0.96, 0.41 * S, 0],
            [sgn * L.halfW * 0.60, 0.52 * S, L.halfL * 0.62],
            [sgn * 0.04 * S, 0.72 * S, L.halfL - 0.04 * S]
        ], 0.024 * S, 18, 6), matHullLower);
        chassisPivot.add(rubRail, chineStrake);

        mountSurfaceDecal(`livery_flank_${tag}`, hullMesh, matLiveryDecal, [1.55 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, offsetUV: [-0.22 * S, -0.06 * S], conformToSurface: 'auto', parent: chassisPivot
        });
    }

    const teakSole = makeMesh('cockpit_teak_sole', makeRoundedBox(L.cockpitHalfW * 1.88, 0.024 * S, (L.cockpitFrontZ - L.cockpitRearZ) * 0.96, 0.008 * S, 1, 2.5), matTeak);
    teakSole.position.set(0, L.cockpitFloorY + 0.014 * S, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5);
    const swimPlat = makeMesh('aft_swim_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.085 * S, 0.44 * S, 0.022 * S, 2, 2.5)), matTeak);
    swimPlat.position.set(0, L.swimPlatformY, -L.halfL - 0.14 * S);
    const swimBumper = makeMesh('swim_platform_trim', makeRoundedBox(L.width * 0.88, 0.05 * S, 0.46 * S, 0.018 * S, 2, 2.5), matTrim);
    swimBumper.position.set(0, L.swimPlatformY - 0.018 * S, -L.halfL - 0.14 * S);
    chassisPivot.add(teakSole, swimPlat, swimBumper);

    const ladderX = -L.halfW * 0.68;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`swim_ladder_rail_${dx > 0 ? 'i' : 'o'}`, [ladderX + dx, L.swimPlatformY + 0.02 * S, -L.halfL - 0.34 * S], [ladderX + dx, 0.08 * S, -L.halfL - 0.38 * S], 0.015 * S, matChrome, { parent: chassisPivot, embed: 0.015 * S });
    }
    for (const [idx, sy] of [0.22 * S, 0.12 * S].entries()) {
        const step = makeMesh(`swim_ladder_step_${idx + 1}`, makeRoundedBox(0.28 * S, 0.022 * S, 0.055 * S, 0.008 * S, 1, 2.5), matTrim);
        step.position.set(ladderX, sy, -L.halfL - 0.36 * S);
        chassisPivot.add(step);
    }

    const engBayRecess = makeMesh('engine_bay_recess', makeRecessedPanel(1.24 * S, 0.24 * S, L.aftHatchLen * 0.88, 0.08 * S, 0.18 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    engBayRecess.position.set(0, L.beltlineY - 0.09 * S, L.aftHatchHingeZ + L.aftHatchLen * 0.5);
    const engBlock = makeMesh('marine_v8_block', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.44 * S, 0.02 * S, 2, 2.4)), matAluminum);
    engBlock.position.set(0, L.beltlineY - 0.11 * S, L.aftHatchHingeZ + L.aftHatchLen * 0.5);
    const engCover = makeMesh('marine_v8_intake', makeRoundedBox(0.32 * S, 0.05 * S, 0.36 * S, 0.012 * S, 2, 2.5), matCushionAccent);
    engCover.position.set(0, L.beltlineY - 0.03 * S, L.aftHatchHingeZ + L.aftHatchLen * 0.5);
    chassisPivot.add(engBayRecess, engBlock, engCover);

    const engineHatchPivot = markNamedPart(mountPivotAtLocal('engine_hatch_pivot', chassisPivot, [0, L.beltlineY + 0.025 * S, L.aftHatchHingeZ], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-52, 0] }, defaultOpenRatio: openAmount
    }));
    const engineHatchHost = makeOffsetGroup(engineHatchPivot, 'engine_hatch_offset', { rot: [-openAmount * 0.72, 0, 0] });
    const sunpadBase = makeMesh('aft_sunpad_frame', bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 0.065 * S, L.aftHatchLen, 0.02 * S, 2, 2.4)), matHull);
    sunpadBase.position.set(0, 0.02 * S, L.aftHatchLen * 0.5);
    const sunpadCushion = makeMesh('aft_sunpad_cushion', makeRoundedBox(1.26 * S, 0.075 * S, L.aftHatchLen * 0.88, 0.028 * S, 2, 2.2), matCushion);
    sunpadCushion.position.set(0, 0.072 * S, L.aftHatchLen * 0.5);
    const sunpadStripe = makeMesh('aft_sunpad_stripe', makeRoundedBox(0.36 * S, 0.024 * S, L.aftHatchLen * 0.86, 0.01 * S, 1, 2.4), matCushionAccent);
    sunpadStripe.position.set(0, 0.105 * S, L.aftHatchLen * 0.5);
    engineHatchHost.add(sunpadBase, sunpadCushion, sunpadStripe);

    buildTelescopingPiston('hatch_piston', chassisPivot, [0.46 * S, L.beltlineY - 0.16 * S, L.aftHatchHingeZ + L.aftHatchLen * 0.52], engineHatchHost, [0.46 * S, 0.0, L.aftHatchLen * 0.55], [0.016 * S, 0.010 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.3 });

    const bowLockerRecess = makeMesh('bow_locker_recess', makeRecessedPanel(0.64 * S, 0.16 * S, 0.58 * S, 0.05 * S, 0.12 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    bowLockerRecess.position.set(0, L.beltlineY + 0.02 * S, L.bowHatchHingeZ + 0.28 * S);
    chassisPivot.add(bowLockerRecess);

    const bowHatchPivot = markNamedPart(mountPivotAtLocal('bow_hatch_pivot', chassisPivot, [0, L.beltlineY + 0.088 * S, L.bowHatchHingeZ], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const bowHatchHost = makeOffsetGroup(bowHatchPivot, 'bow_hatch_offset', { rot: [-openAmount * 0.62, 0, 0] });
    const bowHatchLid = makeMesh('bow_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.048 * S, 0.56 * S, 0.016 * S, 2, 2.4)), matHull);
    bowHatchLid.position.set(0, 0.018 * S, 0.28 * S);
    const bowHatchPad = makeMesh('bow_hatch_pad', makeRoundedBox(0.46 * S, 0.022 * S, 0.42 * S, 0.01 * S, 1, 2.4), matTeak);
    bowHatchPad.position.set(0, 0.044 * S, 0.28 * S);
    bowHatchHost.add(bowHatchLid, bowHatchPad);

    const wsFrontZBot = L.cockpitFrontZ + 0.06 * S;
    const wsFrontZTop = L.cockpitFrontZ - 0.34 * S;
    const wsHalfW = L.cockpitHalfW + 0.08 * S;
    const wsTopHalfW = L.cockpitHalfW - 0.04 * S;
    const wsGlassFront = makeMesh('windshield_glass_front', makeRoundedBox(wsHalfW * 1.92, 0.60 * S, 0.026 * S, 0.008 * S, 2, 2.4), matGlass, false);
    wsGlassFront.userData.aoOccluder = false;
    wsGlassFront.position.set(0, (L.beltlineY + L.windshieldTopY) * 0.5 + 0.02 * S, (wsFrontZBot + wsFrontZTop) * 0.5);
    wsGlassFront.rotation.x = -0.62;
    chassisPivot.add(wsGlassFront);

    makeStrutBetween('windshield_header_top', [-wsTopHalfW, L.windshieldTopY, wsFrontZTop], [wsTopHalfW, L.windshieldTopY, wsFrontZTop], 0.024 * S, matAluminum, { parent: chassisPivot, embed: 0.018 * S });
    makeStrutBetween('windshield_center_mullion', [0, L.beltlineY + 0.04 * S, wsFrontZBot], [0, L.windshieldTopY, wsFrontZTop], 0.018 * S, matAluminum, { parent: chassisPivot, embed: 0.018 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`windshield_pillar_a_${tag}`, [sgn * wsHalfW, L.beltlineY + 0.02 * S, wsFrontZBot - 0.02 * S], [sgn * wsTopHalfW, L.windshieldTopY, wsFrontZTop], 0.024 * S, matAluminum, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`windshield_side_rail_${tag}`, [sgn * wsTopHalfW, L.windshieldTopY, wsFrontZTop], [sgn * (L.cockpitHalfW + 0.09 * S), L.beltlineY + 0.04 * S, L.cockpitFrontZ - 1.04 * S], 0.022 * S, matAluminum, { parent: chassisPivot, embed: 0.02 * S });
        const sideGlass = makeMesh(`windshield_glass_side_${tag}`, makeRoundedBox(0.024 * S, 0.42 * S, 0.72 * S, 0.008 * S, 1, 2.4), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * (wsHalfW - 0.02 * S), L.beltlineY + 0.28 * S, L.cockpitFrontZ - 0.54 * S);
        sideGlass.rotation.z = sgn * 0.16;
        chassisPivot.add(sideGlass);
    }

    const helmX = -0.36 * S;
    const helmZ = L.cockpitFrontZ - 0.14 * S;
    const helmConsole = makeMesh('helm_console_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.44 * S, 0.46 * S, 0.045 * S, 2, 2.3)), matTrim);
    helmConsole.position.set(helmX, L.cockpitFloorY + 0.40 * S, helmZ);
    const mfdBezel = makeMesh('helm_mfd_bezel', makeRecessedPanel(0.46 * S, 0.22 * S, 0.06 * S, 0.02 * S, 0.025 * S, 0.008 * S), matMotor);
    mfdBezel.position.set(helmX, L.cockpitFloorY + 0.52 * S, helmZ - 0.21 * S);
    mfdBezel.rotation.y = Math.PI;
    mfdBezel.rotation.x = 0.26;
    chassisPivot.add(helmConsole, mfdBezel);

    mountSurfaceDecal('helm_mfd_screen', mfdBezel, matMfdDecal, [0.40 * S, 0.17 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: mfdBezel
    });

    const helmWheelPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [helmX, L.cockpitFloorY + 0.44 * S, helmZ - 0.28 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmWheelOffset = makeOffsetGroup(helmWheelPivot, 'helm_wheel_offset', { rot: [0.35, 0, 0] });
    const steerRim = makeMesh('helm_wheel_rim', new THREE.TorusGeometry(0.16 * S, 0.018 * S, 8, 20), matChrome);
    const steerHub = makeMesh('helm_wheel_hub', makeRoundedBox(0.08 * S, 0.08 * S, 0.06 * S, 0.02 * S, 2, 2.4), matTrim);
    helmWheelOffset.add(steerRim, steerHub);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        makeStrutBetween(`helm_spoke_${i + 1}`, [0, 0, 0], [Math.cos(ang) * 0.155 * S, Math.sin(ang) * 0.155 * S, 0], 0.012 * S, matChrome, { parent: helmWheelOffset, embed: 0.01 * S });
    }

    const throttlePivot = markNamedPart(mountPivotAtLocal('throttle_pivot', chassisPivot, [-L.cockpitHalfW + 0.07 * S, L.cockpitFloorY + 0.44 * S, helmZ - 0.22 * S], {
        role: 'throttle_lever', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const throttleStem = makeMesh('throttle_lever_stem', makeRoundedBox(0.024 * S, 0.16 * S, 0.028 * S, 0.008 * S, 1, 2.5), matChrome);
    throttleStem.position.set(0, 0.08 * S, 0);
    const throttleKnob = makeMesh('throttle_lever_knob', makeRoundedBox(0.075 * S, 0.036 * S, 0.044 * S, 0.012 * S, 2, 2.3), matCushionAccent);
    throttleKnob.position.set(0.02 * S, 0.16 * S, 0);
    throttlePivot.add(throttleStem, throttleKnob);

    const portPod = makeMesh('copilot_dash_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.36 * S, 0.40 * S, 0.04 * S, 2, 2.3)), matTrim);
    portPod.position.set(0.36 * S, L.cockpitFloorY + 0.38 * S, helmZ);
    const grabRail = makeMesh('copilot_grab_rail', makeTaperedTube([
        [0.14 * S, L.cockpitFloorY + 0.56 * S, helmZ - 0.14 * S],
        [0.14 * S, L.cockpitFloorY + 0.56 * S, helmZ - 0.24 * S],
        [0.58 * S, L.cockpitFloorY + 0.56 * S, helmZ - 0.24 * S],
        [0.58 * S, L.cockpitFloorY + 0.56 * S, helmZ - 0.14 * S]
    ], 0.014 * S, 14, 6), matChrome);
    chassisPivot.add(portPod, grabRail);

    const seatZ = helmZ - 0.66 * S;
    for (const [sideTag, sx] of [['driver', helmX], ['copilot', 0.36 * S]]) {
        const ped = makeMesh(`seat_pedestal_${sideTag}`, makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.04 * S], [0.055 * S, 0.24 * S], [0, 0.24 * S]], 10), matAluminum);
        ped.position.set(sx, L.cockpitFloorY + 0.01 * S, seatZ);
        const pan = makeMesh(`seat_pan_${sideTag}`, makeRoundedBox(0.50 * S, 0.12 * S, 0.48 * S, 0.035 * S, 2, 2.2), matCushion);
        pan.position.set(sx, L.cockpitFloorY + 0.28 * S, seatZ);
        const back = makeMesh(`seat_back_${sideTag}`, makeRoundedBox(0.48 * S, 0.56 * S, 0.12 * S, 0.035 * S, 2, 2.2), matCushion);
        back.position.set(sx, L.cockpitFloorY + 0.56 * S, seatZ - 0.20 * S);
        back.rotation.x = -0.16;
        const bolster = makeMesh(`seat_bolster_${sideTag}`, makeRoundedBox(0.24 * S, 0.42 * S, 0.04 * S, 0.012 * S, 1, 2.3), matCushionAccent);
        bolster.position.set(sx, L.cockpitFloorY + 0.56 * S, seatZ - 0.14 * S);
        bolster.rotation.x = -0.16;
        chassisPivot.add(ped, pan, back, bolster);
    }

    const rearBenchBase = makeMesh('rear_bench_cushion', makeRoundedBox(L.cockpitHalfW * 1.84, 0.16 * S, 0.44 * S, 0.036 * S, 2, 2.2), matCushion);
    rearBenchBase.position.set(0, L.cockpitFloorY + 0.24 * S, L.cockpitRearZ + 0.26 * S);
    const rearBenchBack = makeMesh('rear_bench_backrest', makeRoundedBox(L.cockpitHalfW * 1.84, 0.36 * S, 0.13 * S, 0.032 * S, 2, 2.2), matCushion);
    rearBenchBack.position.set(0, L.cockpitFloorY + 0.48 * S, L.cockpitRearZ + 0.06 * S);
    rearBenchBack.rotation.x = -0.14;
    chassisPivot.add(rearBenchBase, rearBenchBack);

    const gearcaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.03 * S], [0.062 * S, 0.16 * S], [0.056 * S, 0.32 * S], [0, 0.36 * S]], 10);
    gearcaseGeo.rotateX(Math.PI * 0.5);
    const propHubGeo = makeLatheProfile([[0, 0], [0.046 * S, 0.01 * S], [0.038 * S, 0.11 * S], [0, 0.14 * S]], 10);
    propHubGeo.rotateX(-Math.PI * 0.5);

    const outboardPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ox = sgn * L.outboardOffsetX;
        makeStrutBetween(`transom_bracket_${tag}`, [ox, L.beltlineY - 0.22 * S, -L.halfL + 0.06 * S], [ox, L.beltlineY - 0.20 * S, L.outboardZ + 0.04 * S], 0.055 * S, matAluminum, { parent: chassisPivot, embed: 0.03 * S });

        const obPivot = markNamedPart(mountPivotAtLocal(`outboard_${tag}_pivot`, chassisPivot, [ox, L.beltlineY - 0.16 * S, L.outboardZ], {
            role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));
        outboardPivots[tag] = obPivot;

        const cowl = makeMesh(`outboard_cowl_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.52 * S, 0.065 * S, 2, 2.3, 0.84)), matMotor);
        cowl.position.set(0, 0.16 * S, -0.04 * S);
        const cowlStripe = makeMesh(`outboard_stripe_${tag}`, makeRoundedBox(0.33 * S, 0.06 * S, 0.44 * S, 0.016 * S, 1, 2.4), matCushionAccent);
        cowlStripe.position.set(0, 0.24 * S, -0.05 * S);
        const midLeg = makeMesh(`outboard_leg_${tag}`, makeRoundedBox(0.14 * S, 0.54 * S, 0.26 * S, 0.024 * S, 2, 2.5), matMotor);
        midLeg.position.set(0, -0.28 * S, -0.02 * S);
        const cavPlate = makeMesh(`outboard_cav_plate_${tag}`, makeRoundedBox(0.28 * S, 0.022 * S, 0.34 * S, 0.008 * S, 1, 2.5), matAluminum);
        cavPlate.position.set(0, -0.44 * S, -0.06 * S);
        const torpedo = makeMesh(`outboard_gearcase_${tag}`, gearcaseGeo, matMotor);
        torpedo.position.set(0, -0.58 * S, -0.18 * S);
        const skeg = makeMesh(`outboard_skeg_${tag}`, makeRoundedBox(0.024 * S, 0.16 * S, 0.18 * S, 0.006 * S, 1, 2.5), matMotor);
        skeg.position.set(0, -0.68 * S, -0.04 * S);
        obPivot.add(cowl, cowlStripe, midLeg, cavPlate, torpedo, skeg);

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, obPivot, [0, -0.58 * S, -0.22 * S], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 240, spinAxis: 'z' }
        }));
        const hub = makeMesh(`prop_hub_${tag}`, propHubGeo, matProp);
        propPivot.add(hub);
        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const blade = makeMesh(`prop_blade_${tag}_${b + 1}`, makeRoundedBox(0.068 * S, L.rProp * 0.86, 0.016 * S, 0.006 * S, 1, 2.4), matProp);
            blade.position.set(Math.cos(ang) * L.rProp * 0.48, Math.sin(ang) * L.rProp * 0.48, -0.04 * S);
            blade.rotation.z = ang - Math.PI * 0.5;
            blade.rotation.y = 0.46;
            propPivot.add(blade);
        }
    }
    gearcaseGeo.dispose();
    propHubGeo.dispose();

    if (hasWakeTower) {
        const towerBaseZ = L.cockpitRearZ + 0.18 * S;
        const towerTopZ = L.cockpitRearZ + 0.62 * S;
        const towerTopHalfW = L.cockpitHalfW * 0.86;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const archLeg = makeMesh(`wake_tower_leg_${tag}`, makeTaperedTube([
                [sgn * (L.halfW - 0.08 * S), L.beltlineY - 0.02 * S, towerBaseZ],
                [sgn * (L.halfW - 0.05 * S), L.beltlineY + 0.54 * S, towerBaseZ + 0.24 * S],
                [sgn * (towerTopHalfW + 0.14 * S), L.towerTopY - 0.14 * S, towerTopZ - 0.04 * S],
                [sgn * towerTopHalfW, L.towerTopY, towerTopZ]
            ], L.rArch, 16, 8), matAluminum);
            const aftBrace = makeStrutBetween(`wake_tower_brace_${tag}`, [sgn * (L.halfW - 0.08 * S), L.beltlineY - 0.02 * S, towerBaseZ - 0.42 * S], [sgn * (L.halfW - 0.06 * S), L.beltlineY + 0.64 * S, towerBaseZ + 0.26 * S], 0.024 * S, matAluminum, { parent: chassisPivot, embed: 0.025 * S });
            chassisPivot.add(archLeg, aftBrace);

            const spkPod = makeMesh(`tower_speaker_${tag}`, makeLatheProfile([[0, 0], [0.095 * S, 0.02 * S], [0.105 * S, 0.16 * S], [0.08 * S, 0.24 * S], [0, 0.26 * S]], 12), matMotor);
            spkPod.rotation.x = Math.PI * 0.5;
            spkPod.position.set(sgn * 0.48 * S, L.towerTopY - 0.09 * S, towerTopZ - 0.10 * S);
            chassisPivot.add(spkPod);
        }
        makeStrutBetween('wake_tower_crossbar', [-towerTopHalfW, L.towerTopY, towerTopZ], [towerTopHalfW, L.towerTopY, towerTopZ], L.rArch, matAluminum, { parent: chassisPivot, embed: 0.025 * S });
        const towPylon = makeMesh('wake_tow_pylon', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.026 * S, 0.06 * S], [0.036 * S, 0.11 * S], [0, 0.12 * S]], 10), matChrome);
        towPylon.position.set(0, L.towerTopY + 0.02 * S, towerTopZ);
        const towerLightbar = makeMesh('tower_led_lightbar', makeRoundedBox(0.62 * S, 0.055 * S, 0.08 * S, 0.014 * S, 2, 2.5), matLight, false);
        towerLightbar.position.set(0, L.towerTopY + 0.055 * S, towerTopZ + 0.04 * S);
        const vhfAntenna = makeStrutBetween('vhf_whip_antenna', [-towerTopHalfW + 0.08 * S, L.towerTopY, towerTopZ], [-towerTopHalfW - 0.04 * S, L.towerTopY + 0.54 * S, towerTopZ - 0.16 * S], [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot, embed: 0.02 * S });
        const mastLight = makeMesh('masthead_anchor_light', makeRoundedBox(0.046 * S, 0.06 * S, 0.046 * S, 0.016 * S, 1, 2.4), matNavWhite, false);
        mastLight.position.set(0, L.towerTopY + 0.15 * S, towerTopZ);
        chassisPivot.add(towPylon, towerLightbar, vhfAntenna, mastLight);
    }

    const cleatGeo = makeRoundedBox(0.034 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bowRail = makeMesh(`bow_grab_rail_${tag}`, makeTaperedTube([
            [sgn * L.halfW * 0.80, L.beltlineY + 0.04 * S, L.cockpitFrontZ + 0.18 * S],
            [sgn * L.halfW * 0.78, L.beltlineY + 0.15 * S, L.cockpitFrontZ + 0.24 * S],
            [sgn * L.halfW * 0.44, L.beltlineY + 0.14 * S, L.halfL * 0.74],
            [sgn * L.halfW * 0.42, L.beltlineY + 0.04 * S, L.halfL * 0.78]
        ], 0.014 * S, 14, 6), matChrome);
        chassisPivot.add(bowRail);

        for (const [czTag, cz, cx] of [['f', L.halfL * 0.52, L.halfW * 0.68], ['r', -L.halfL + 0.32 * S, L.halfW * 0.86]]) {
            const cleat = makeMesh(`deck_cleat_${czTag}${tag}`, cleatGeo, matChrome);
            cleat.position.set(sgn * cx, L.beltlineY + 0.055 * S, cz);
            chassisPivot.add(cleat);
        }

        const navLamp = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.04 * S, 0.042 * S, 0.12 * S, 0.012 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLamp.position.set(sgn * (L.halfW * 0.56), L.beltlineY - 0.02 * S, L.halfL * 0.66);
        const dockLamp = makeMesh(`bow_dock_light_${tag}`, makeRoundedBox(0.05 * S, 0.052 * S, 0.14 * S, 0.012 * S, 1, 2.5), matLight, false);
        dockLamp.position.set(sgn * (L.halfW * 0.34), L.beltlineY - 0.14 * S, L.halfL * 0.82);
        const cockpitLed = makeMesh(`cockpit_courtesy_led_${tag}`, makeRoundedBox(0.022 * S, 0.026 * S, 1.32 * S, 0.008 * S, 1, 2.4), matLight, false);
        cockpitLed.position.set(sgn * (L.cockpitHalfW - 0.015 * S), L.cockpitFloorY + 0.14 * S, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5);
        chassisPivot.add(navLamp, dockLamp, cockpitLed);
    }
    cleatGeo.dispose();

    const bowChock = makeMesh('bow_anchor_roller', makeRoundedBox(0.11 * S, 0.065 * S, 0.24 * S, 0.015 * S, 2, 2.5), matChrome);
    bowChock.position.set(0, L.beltlineY + 0.025 * S, L.halfL - 0.08 * S);
    const transomGlow = makeMesh('transom_underwater_led', makeRoundedBox(0.96 * S, 0.036 * S, 0.032 * S, 0.01 * S, 1, 2.5), matLight, false);
    transomGlow.position.set(0, 0.24 * S, -L.halfL - 0.01 * S);
    chassisPivot.add(bowChock, transomGlow);

    addSocket('driver_seat', chassisPivot, [helmX, L.cockpitFloorY + 0.34 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.36 * S, L.cockpitFloorY + 0.34 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', outboardPivots.l, [0, -0.58 * S, -0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', outboardPivots.r, [0, -0.58 * S, -0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_boat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.68).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.width.toFixed(4))
        }
    });
}