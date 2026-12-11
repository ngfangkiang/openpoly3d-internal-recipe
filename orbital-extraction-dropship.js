// Asset: orbital_extraction_dropship | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-root VTOL orbital dropship
// Articulation: canopy_pivot + telescoping piston, ramp_pivot, nacelle_l/r_pivot, tricycle gear, optional dorsal turret

export const meta = {
    id: 'orbital_extraction_dropship',
    name: 'Orbital Extraction Dropship',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'openable_ramp', 'vtol_thrusters', 'turret_mount'],
    sceneTags: ['space', 'dropship', 'aircraft', 'vtol', 'extraction', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'vanguard_olive', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 5.8, min: 5.2, max: 6.6, step: 0.2 },
        hasDefenseTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White', values: { colorway: 'orbital_white', accentColor: '', fuselageLength: 5.8, hasDefenseTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recon', values: { colorway: 'vanguard_olive', accentColor: '', fuselageLength: 5.2, hasDefenseTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Extraction Open', values: { colorway: 'rescue_amber', accentColor: '#00E5FF', fuselageLength: 6.6, hasDefenseTurret: true, openAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Orbital Drop', values: { colorway: 'orbital_white', accentColor: '#00E5FF', fuselageLength: 6.0, hasDefenseTurret: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmed Medevac', values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', fuselageLength: 6.2, hasDefenseTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_supply_crate', 'space_exo_trooper', 'orbital_landing_pad', 'recon_hover_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildElevatedTurret, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'vanguard_olive', 'rescue_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 5.2, 6.6, 5.8);
    const hasDefenseTurret = options.hasDefenseTurret !== undefined ? Boolean(options.hasDefenseTur) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasDefenseTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E8EFF5', frame: '#343D48', accent: '#E05A2B', shield: '#232830', glow: '#00E5FF', stripe: '#1E242C' },
        vanguard_olive: { hull: '#586954', frame: '#2B312B', accent: '#D4A24C', shield: '#202421', glow: '#FF9E2C', stripe: '#1A1E1B' },
        rescue_amber: { hull: '#E69B35', frame: '#2E3540', accent: '#EEF5FB', shield: '#21262D', glow: '#00E5FF', stripe: '#1B2028' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = fuselageLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: fuselageLength * S,
        halfL,
        wingSpan: 4.50 * S,
        bellyY: 0.62 * S,
        beltlineY: 1.24 * S,
        dorsalDeckY: 1.66 * S,
        tubDepth: 0.40 * S,
        cockpitW: 0.94 * S,
        cockpitFrontZ: halfL * 0.68,
        cockpitRearZ: halfL * 0.16,
        rWheel: 0.24 * S,
        tireW: 0.16 * S,
        noseGearZ: halfL * 0.56,
        mainGearZ: -halfL * 0.34,
        mainGearX: 0.86 * S,
        nacelleX: 1.72 * S,
        nacelleY: 1.18 * S,
        nacelleZ: -0.46 * S,
        rampH: 0.80 * S,
        rampW: 1.24 * S,
        hasDefenseTurret
    });

    const matHull = makeMat('mat_drop_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.65,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drop_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'carbon_weave'
    });
    const matShield = makeMat('mat_drop_heatshield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_drop_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.34, metalness: 0.18
    });
    const matChrome = makeMat('mat_drop_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSeat = makeMat('mat_drop_seat', 'secondary_trim', {
        color: '#2A303A', roughness: 0.72, metalness: 0.05, microKind: 'leather'
    });
    const matTire = makeMat('mat_drop_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_drop_rim', 'metal_hardware', {
        color: '#9AA6B4', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_drop_rotor', 'metal_hardware', {
        color: '#636B76', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_drop_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_drop_glass', 'glass_clear', {
        color: '#88D4F5', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_drop_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_drop_nav_red', 'emissive_core', {
        color: '#FF3B30', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_drop_nav_green', 'emissive_core', {
        color: '#34C759', roughness: 0.16, metalness: 0.05,
        emissive: '#34C759', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#34C759', dayEmissiveIntensity: 0.28,
        nightEmissive: '#34C759', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const liveryMat = makeCanvasDecal('mat_drop_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.56, w - 32, h * 0.20);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(16, h * 0.44, w - 32, h * 0.10);
        for (let i = 0; i < 4; i++) {
            const x0 = 28 + i * 26;
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.56);
            ctx.lineTo(x0 + 14, h * 0.56);
            ctx.lineTo(x0 + 4, h * 0.76);
            ctx.lineTo(x0 - 10, h * 0.76);
            ctx.closePath();
            ctx.fillStyle = '#F2C14E';
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORBITAL-07', w - 28, h * 0.66, w * 0.58);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('DROP / EXTRACTION', w - 28, h * 0.28, w * 0.65);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.10 });

    const tailCodeMat = makeCanvasDecal('mat_drop_tailcode', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(14, h * 0.18, w - 28, h * 0.14);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EX-07', w * 0.5, h * 0.64, w - 28);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drop_hull) matByName.mat_drop_hull.color.set(p.hull);
        if (matByName.mat_drop_frame) matByName.mat_drop_frame.color.set(p.frame);
        if (matByName.mat_drop_accent) matByName.mat_drop_accent.color.set(p.accent);
        if (matByName.mat_drop_heatshield) matByName.mat_drop_heatshield.color.set(p.shield);
        if (matByName.mat_drop_caliper) matByName.mat_drop_caliper.color.set(p.accent);
        if (matByName.mat_drop_glow) {
            matByName.mat_drop_glow.color.set(gx);
            setDayEmissive(matByName.mat_drop_glow, gx, 0.32);
            setNightEmissive(matByName.mat_drop_glow, gx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-14, 14] }
    }));

    // Shared 10-vertex fuselage cross-sections (open cockpit bay + closed nose/bulkheads/troop hull)
    const cockFloorY = L.beltlineY - L.tubDepth;
    const cockHalfW = L.cockpitW * 0.5;
    const sNoseTip = makeFuselageCockpitSection(0.18 * S, 1.00 * S, 1.00 * S, 0.84 * S, 0.10 * S, { closed: true, crownY: 1.02 * S, bellyWidthRatio: 0.65 });
    const sNoseFwd = makeFuselageCockpitSection(0.58 * S, 1.16 * S, 1.16 * S, 0.68 * S, 0.34 * S, { closed: true, crownY: 1.22 * S, bellyWidthRatio: 0.72 });
    const sCockFrontBulk = makeFuselageCockpitSection(0.74 * S, L.beltlineY, L.beltlineY, L.bellyY, cockHalfW, { closed: true, crownY: L.beltlineY + 0.04 * S, bellyWidthRatio: 0.78 });
    const sCockFrontOpen = makeFuselageCockpitSection(0.78 * S, L.beltlineY, cockFloorY, L.bellyY, cockHalfW, { sillWidth: 0.18 * S, bellyWidthRatio: 0.80 });
    const sCockRearOpen = makeFuselageCockpitSection(0.94 * S, L.beltlineY, cockFloorY, L.bellyY, cockHalfW, { sillWidth: 0.24 * S, bellyWidthRatio: 0.84 });
    const sCockRearBulk = makeFuselageCockpitSection(0.98 * S, L.beltlineY + 0.04 * S, L.beltlineY + 0.04 * S, L.bellyY, cockHalfW, { closed: true, crownY: L.dorsalDeckY - 0.04 * S, bellyWidthRatio: 0.85 });
    const sMidTroop = makeFuselageCockpitSection(1.06 * S, L.dorsalDeckY - 0.08 * S, L.dorsalDeckY - 0.08 * S, L.bellyY, 0.56 * S, { closed: true, crownY: L.dorsalDeckY, bellyWidthRatio: 0.86 });
    const sRearBay = makeFuselageCockpitSection(0.96 * S, L.dorsalDeckY - 0.10 * S, L.dorsalDeckY - 0.10 * S, L.bellyY + 0.04 * S, 0.54 * S, { closed: true, crownY: L.dorsalDeckY - 0.04 * S, bellyWidthRatio: 0.82 });
    const sTransom = makeFuselageCockpitSection(0.84 * S, L.dorsalDeckY - 0.18 * S, L.dorsalDeckY - 0.18 * S, L.bellyY + 0.08 * S, 0.48 * S, { closed: true, crownY: L.dorsalDeckY - 0.12 * S, bellyWidthRatio: 0.76 });

    const zStations = [
        -L.halfL,
        -L.halfL * 0.55,
        -L.halfL * 0.05,
        L.cockpitRearZ - 0.08 * S,
        L.cockpitRearZ,
        L.cockpitFrontZ,
        L.cockpitFrontZ + 0.08 * S,
        L.halfL * 0.88,
        L.halfL
    ];
    const fuselagePath = zStations.map((z) => [0, 0, z]);
    const totalZ = zStations[zStations.length - 1] - zStations[0];
    const stationProfiles = [
        sTransom, sRearBay, sMidTroop, sCockRearBulk, sCockRearOpen, sCockFrontOpen, sCockFrontBulk, sNoseFwd, sNoseTip
    ];
    const fuselageStations = zStations.map((z, idx) => ({
        t: (z - zStations[0]) / totalZ,
        profile: stationProfiles[idx],
        scaleX: 1,
        scaleY: 1
    }));

    const fuselageGeo = makeLoftSurface(fuselagePath, fuselageStations, {
        tubularSeg: 32, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const fuselageMesh = markNamedPart(makeMesh('dropship_fuselage', fuselageGeo, matHull));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    // Thermal re-entry belly heat-shield plates
    const heatShield = makeMesh('belly_heat_shield', bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.07 * S, L.length * 0.66, 0.02 * S, 2, 2.5)), matShield);
    heatShield.position.set(0, L.bellyY + 0.01 * S, -0.06 * S);
    fuselagePivot.add(heatShield);

    // Armored nose radome chin & twin landing floodlights
    const noseCap = makeMesh('nose_radome_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.36 * S, 0.05 * S, 2, 2.3)), matFrame);
    noseCap.position.set(0, 0.90 * S, L.halfL - 0.14 * S);
    fuselagePivot.add(noseCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlHousing = makeMesh(`nose_light_housing_${tag}`, makeRecessedPanel(0.18 * S, 0.11 * S, 0.08 * S, 0.018 * S, 0.032 * S, 0.008 * S), matFrame);
        hlHousing.position.set(sgn * 0.36 * S, 0.90 * S, L.halfL * 0.86);
        const hlLens = makeMesh(`nose_light_lens_${tag}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.025 * S, 0.008 * S, 1, 2.6), matGlow, false);
        hlLens.position.set(sgn * 0.36 * S, 0.90 * S, L.halfL * 0.86 + 0.028 * S);
        fuselagePivot.add(hlHousing, hlLens);
    }

    // Dorsal avionics spine behind cockpit (d_trim with normalHint [0,1,0], scaleX = +Y height, scaleY = +X half-width)
    const spineGeo = makeLoftSurface(
        [[0, L.dorsalDeckY - 0.06 * S, -L.halfL + 0.26 * S], [0, L.dorsalDeckY - 0.03 * S, -0.35 * S], [0, L.dorsalDeckY - 0.06 * S, L.cockpitRearZ - 0.12 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.38 * S },
            { t: 0.55, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.44 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.34 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const spineMesh = makeMesh('dorsal_avionics_spine', spineGeo, matFrame);
    fuselagePivot.add(spineMesh);
    spineGeo.dispose();

    // Side armored cheek sponsons & recessed RCS thruster banks (upAxis '+x' / '-x')
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`hull_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.42 * S, L.length * 0.46, 0.035 * S, 2, 2.4)), matHull);
        sponson.position.set(sgn * 1.04 * S, 0.98 * S, -0.32 * S);
        const sideVent = makeMesh(`hull_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.62 * S, 0.026 * S, 0.042 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideVent.position.set(sgn * 1.15 * S, 1.02 * S, 0.18 * S);
        const rcsPod = makeMesh(`rcs_cluster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.28 * S, 0.02 * S, 2, 2.5)), matFrame);
        rcsPod.position.set(sgn * 0.72 * S, 1.04 * S, L.cockpitFrontZ + 0.12 * S);
        fuselagePivot.add(sponson, sideVent, rcsPod);

        mountSurfaceDecal(`livery_flank_${tag}`, sponson, liveryMat, [0.96 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
        });
    }

    // Hero Asymmetry: Left (+X) orbital telemetry dish & mast; Right (-X) rescue spotlight & coolant canisters
    const dishBase = makeMesh('comms_mast_base_l', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.26 * S, 0.02 * S, 2, 2.4)), matFrame);
    dishBase.position.set(0.68 * S, L.dorsalDeckY - 0.02 * S, -0.10 * S);
    const dishGeo = makeLatheProfile([[0, 0], [0.17 * S, 0.02 * S], [0.22 * S, 0.08 * S], [0.20 * S, 0.09 * S], [0.04 * S, 0.03 * S], [0, 0.03 * S]], 14);
    dishGeo.rotateX(Math.PI * 0.42);
    const commsDish = makeMesh('orbital_comms_dish_l', dishGeo, matAccent);
    commsDish.position.set(0.76 * S, L.dorsalDeckY + 0.20 * S, -0.06 * S);
    const dishFeed = makeMesh('comms_dish_feed_l', makeRoundedBox(0.04 * S, 0.04 * S, 0.16 * S, 0.01 * S, 1, 2.5), matChrome);
    dishFeed.position.set(0.76 * S, L.dorsalDeckY + 0.22 * S, 0.04 * S);
    makeStrutBetween('comms_mast_arm_l', [0.68 * S, L.dorsalDeckY + 0.02 * S, -0.12 * S], [0.76 * S, L.dorsalDeckY + 0.18 * S, -0.08 * S], 0.026 * S, matFrame, { parent: fuselagePivot });
    fuselagePivot.add(dishBase, commsDish, dishFeed);
    dishGeo.dispose();

    const canisterGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.015 * S], [0.072 * S, 0.34 * S], [0.055 * S, 0.39 * S], [0, 0.40 * S]], 10);
    canisterGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const tank = makeMesh(`coolant_tank_r_${i + 1}`, canisterGeo, i === 0 ? matAccent : matChrome);
        tank.position.set(-0.74 * S, L.dorsalDeckY - 0.08 * S + i * 0.13 * S, -0.18 * S);
        fuselagePivot.add(tank);
    }
    canisterGeo.dispose();
    const searchlight = makeMesh('rescue_searchlight_r', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.22 * S, 0.025 * S, 2, 2.4)), matFrame);
    searchlight.position.set(-0.72 * S, 0.90 * S, L.cockpitFrontZ + 0.22 * S);
    const searchLens = makeMesh('rescue_searchlight_lens_r', makeRoundedBox(0.12 * S, 0.08 * S, 0.024 * S, 0.01 * S, 1, 2.6), matGlow, false);
    searchLens.position.set(-0.72 * S, 0.90 * S, L.cockpitFrontZ + 0.33 * S);
    fuselagePivot.add(searchlight, searchLens);

    // Single-seat orbital cockpit + framed bubble canopy + telescoping hydraulic piston
    const cockpit = buildAircraftCockpit('dropship', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: glowHex
    }, { trim: matFrame, tub: matShield, interior: matFrame, seat: matSeat, dark: matShield, accent: matAccent, glass: matGlass, hudGlass: matGlass, body: matHull });

    const canopy = buildVehicleCanopy('dropship_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matFrame, frame: matFrame, body: matHull });

    buildTelescopingPiston('canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal, [0.018 * S, 0.011 * S],
        { cylinder: matFrame, rod: matChrome }, { maxStrokeRatio: 2.2 });

    // Rear recessed troop extraction bay + articulated boarding ramp
    const bayRecess = makeMesh('rear_extraction_bay', makeRecessedPanel(L.rampW + 0.10 * S, L.rampH + 0.08 * S, 0.28 * S, 0.06 * S, 0.22 * S, 0.014 * S, { upAxis: '-z' }), matFrame);
    bayRecess.position.set(0, L.bellyY + 0.10 * S + L.rampH * 0.5, -L.halfL + 0.12 * S);
    const bayGlowBar = makeMesh('bay_interior_light', makeRoundedBox(L.rampW * 0.72, 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    bayGlowBar.position.set(0, L.bellyY + L.rampH + 0.04 * S, -L.halfL + 0.18 * S);
    fuselagePivot.add(bayRecess, bayGlowBar);

    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', fuselagePivot, [0, L.bellyY + 0.08 * S, -L.halfL + 0.02 * S], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-125, 0] }, defaultOpenRatio: openAmount
    }));
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [-openAmount * 2.10, 0, 0] });
    const rampSlab = makeMesh('rear_boarding_ramp', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, 0.09 * S, 0.018 * S, 2, 2.5)), matHull);
    rampSlab.position.set(0, L.rampH * 0.5, -0.045 * S);
    const rampTread = makeMesh('ramp_inner_tread', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW * 0.86, L.rampH * 0.86, 0.03 * S, 0.01 * S, 1, 2.5)), matShield);
    rampTread.position.set(0, L.rampH * 0.5, 0.012 * S);
    const rampStripe = makeMesh('ramp_hazard_lip', makeRoundedBox(L.rampW * 0.92, 0.09 * S, 0.105 * S, 0.014 * S, 1, 2.5), matAccent);
    rampStripe.position.set(0, L.rampH - 0.06 * S, -0.045 * S);
    rampOffset.add(rampSlab, rampTread, rampStripe);
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`ramp_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matChrome);
        knuckle.position.set(sgn * (L.rampW * 0.42), 0.02 * S, -0.02 * S);
        rampOffset.add(knuckle);
    }

    // Twin stub wings + VTOL tilt-thruster nacelles
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.28 * S, 0.08 * S], [0.31 * S, 0.24 * S],
        [0.26 * S, 0.34 * S], [0.21 * S, 0.34 * S], [0.17 * S, 0.14 * S], [0, 0.12 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);

    const coreDiskGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.01 * S], [0.16 * S, 0.06 * S], [0, 0.06 * S]], 12);
    coreDiskGeo.rotateX(-Math.PI * 0.5);

    const nacelleOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface(
            [[sgn * 0.82 * S, 1.24 * S, -0.22 * S], [sgn * 1.66 * S, 1.18 * S, -0.44 * S], [sgn * (L.wingSpan * 0.5), 1.14 * S, -0.66 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: 1.38 * S },
                { t: 0.68, profile: 'airfoil', thickness: 0.18 * S, chord: 1.04 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.62 * S }
            ],
            { tubularSeg: 12, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matHull)));
        wingGeo.dispose();

        // Wingtip vertical winglet + nav strobe
        const winglet = makeMesh(`winglet_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.36 * S, 0.56 * S, 0.016 * S, 2, 2.5)), matAccent);
        winglet.position.set(sgn * (L.wingSpan * 0.5 - 0.02 * S), 1.24 * S, -0.68 * S);
        winglet.rotation.z = -sgn * 0.22;
        const navLamp = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.05 * S, 0.06 * S, 0.12 * S, 0.012 * S, 1, 2.5), side === 'l' ? matNavRed : matNavGreen, false);
        navLamp.position.set(sgn * (L.wingSpan * 0.5 + 0.03 * S), 1.36 * S, -0.56 * S);
        fuselagePivot.add(winglet, navLamp);

        // Under-wing extraction supply pod
        const podBody = makeMesh(`wing_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.92 * S, 0.04 * S, 2, 2.4)), matFrame);
        podBody.position.set(sgn * 1.26 * S, 0.96 * S, -0.34 * S);
        const podBand = makeMesh(`wing_pod_band_${side}`, makeRoundedBox(0.28 * S, 0.24 * S, 0.16 * S, 0.02 * S, 1, 2.5), matAccent);
        podBand.position.set(sgn * 1.26 * S, 0.96 * S, -0.14 * S);
        makeStrutBetween(`wing_pod_pylon_${side}`, [sgn * 1.26 * S, 1.18 * S, -0.34 * S], [sgn * 1.26 * S, 1.02 * S, -0.34 * S], 0.045 * S, matFrame, { parent: fuselagePivot });
        fuselagePivot.add(podBody, podBand);

        // VTOL tilt-thruster nacelle pivot
        makeStrutBetween(`nacelle_trunnion_${side}`, [sgn * 1.48 * S, L.nacelleY, L.nacelleZ], [sgn * L.nacelleX, L.nacelleY, L.nacelleZ], 0.075 * S, matChrome, { parent: fuselagePivot });
        const nacPivot = markNamedPart(mountPivotAtLocal(`nacelle_${side}_pivot`, fuselagePivot, [sgn * L.nacelleX, L.nacelleY, L.nacelleZ], {
            role: 'vtol_thruster', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 15] }, defaultOpenRatio: openAmount
        }));
        const nacOff = makeOffsetGroup(nacPivot, `nacelle_${side}_offset`, { rot: [-openAmount * 1.15, 0, 0] });
        nacelleOffsets[side] = nacOff;

        const cowl = makeMesh(`nacelle_cowl_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.54 * S, 1.44 * S, 0.09 * S, 2, 2.3)), matHull);
        const cowlStripe = makeMesh(`nacelle_stripe_${side}`, makeRoundedBox(0.585 * S, 0.12 * S, 0.56 * S, 0.02 * S, 1, 2.5), matAccent);
        cowlStripe.position.set(0, 0.04 * S, 0.10 * S);
        const intake = makeMesh(`nacelle_intake_${side}`, makeRecessedPanel(0.42 * S, 0.38 * S, 0.14 * S, 0.04 * S, 0.09 * S, 0.014 * S, { upAxis: '+z' }), matFrame);
        intake.position.set(0, 0, 0.70 * S);
        const louver = makeMesh(`nacelle_radiator_${side}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.56 * S, 0.024 * S, 0.04 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        louver.position.set(sgn * 0.27 * S, 0, -0.06 * S);
        const nozzle = makeMesh(`nacelle_nozzle_${side}`, nozzleGeo, matFrame);
        nozzle.position.set(0, 0, -0.68 * S);
        const core = makeMesh(`nacelle_core_${side}`, coreDiskGeo, matGlow, false);
        core.position.set(0, 0, -0.90 * S);
        nacOff.add(cowl, cowlStripe, intake, louver, nozzle, core);

        addCollider({ name: `col_nacelle_${side}`, type: 'box', parentNode: nacOff, center: [0, 0, -0.06 * S], halfExtents: [0.30 * S, 0.29 * S, 0.86 * S], layer: 'vehicle' });
    }
    nozzleGeo.dispose();
    coreDiskGeo.dispose();

    // Twin canted V-tail vertical stabilizers + articulated rudders
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * 0.24 * S, 0.82 * S, -0.34 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.92 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.06 * S, chord: 0.48 * S }
            ],
            { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
        );
        const finMesh = makeMesh(`tail_fin_${side}`, finGeo, matHull);
        finMesh.position.set(sgn * 0.76 * S, L.dorsalDeckY - 0.14 * S, -L.halfL + 0.58 * S);
        fuselagePivot.add(finMesh);
        finGeo.dispose();

        mountSurfaceDecal(`tail_code_${side}`, finMesh, tailCodeMat, [0.30 * S, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.06 * S]
        });

        const rudPivot = mountPivotAtLocal(`rudder_${side}_pivot`, fuselagePivot, [sgn * 0.86 * S, L.dorsalDeckY + 0.24 * S, -L.halfL + 0.04 * S], {
            role: 'rudder_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
        });
        const rudOff = makeOffsetGroup(rudPivot, `rudder_${side}_offset`, { rot: [-0.36, 0, -sgn * 0.28] });
        const rudBlade = makeMesh(`rudder_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.64 * S, 0.18 * S, 0.012 * S, 1, 2.5)), matAccent);
        rudBlade.position.set(0, 0, -0.08 * S);
        rudOff.add(rudBlade);
    }

    // Optional self-shot-safe dorsal defense turret
    let turretRes = null;
    if (L.hasDefenseTurret) {
        turretRes = buildElevatedTurret(fuselagePivot, {
            scale: S,
            baseY: L.dorsalDeckY - 0.02 * S,
            turretZ: -0.78 * S,
            driverSeatTopY: cockpit.driverSeatPos[1] + 0.34 * S,
            seatHeadrestTopY: cockpit.seatHeadrestTopY,
            cockpitRoofY: L.beltlineY + canopy.canopyH,
            driverSeatZ: cockpit.driverSeatPos[2],
            barrelOffsetZ: 0.14 * S,
            maxDepressDeg: -8,
            recoilStroke: 0.12 * S
        }, { frame: matFrame, trim: matShield, armor: matHull });

        const recW = Math.min(0.32 * S, turretRes.cradleInnerHalfW * 1.85);
        const receiver = makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.20 * S, 0.44 * S, 0.028 * S, 2, 2.4)), matFrame);
        const topSensor = makeMesh('turret_optic_pod', makeRoundedBox(recW * 0.48, 0.075 * S, 0.18 * S, 0.015 * S, 1, 2.5), matAccent);
        topSensor.position.set(0, 0.135 * S, 0.04 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(recW * 0.30, 0.042 * S, 0.02 * S, 0.008 * S, 1, 2.6), matGlow, false);
        opticLens.position.set(0, 0.135 * S, 0.135 * S);
        turretRes.barrelPitch.add(receiver, topSensor, opticLens);

        const drumGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.012 * S], [0.095 * S, 0.11 * S], [0, 0.12 * S]], 10);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matHull);
        ammoDrum.position.set(recW * 0.5 - 0.01 * S, -0.01 * S, -0.04 * S);
        turretRes.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        const barrelGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.56 * S], [0.036 * S, 0.58 * S], [0.036 * S, 0.66 * S], [0, 0.66 * S]], 10);
        barrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const barrel = makeMesh(`turret_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matChrome);
            barrel.position.set(sgn * recW * 0.26, 0.01 * S, 0.12 * S);
            turretRes.recoilPivot.add(barrel);
        }
        barrelGeo.dispose();
        addSocket('turret_muzzle', turretRes.recoilPivot, [0, 0.01 * S, 0.78 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // Tricycle landing gear with oleo struts + fork/axle stubs (zero tire clipping)
    const strutTopY = L.bellyY + 0.04 * S;
    const strutDrop = strutTopY - L.rWheel;

    const noseBay = makeMesh('nose_gear_bay', makeRecessedPanel(0.38 * S, 0.10 * S, 0.58 * S, 0.04 * S, 0.07 * S, 0.01 * S, { upAxis: '-y' }), matShield);
    noseBay.position.set(0, L.bellyY + 0.02 * S, L.noseGearZ);
    fuselagePivot.add(noseBay);

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, strutTopY, L.noseGearZ], {
        role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] }
    }));
    makeStrutBetween('nose_oleo_upper', [0, 0.02 * S, 0], [0, -(strutDrop - 0.14 * S), 0], 0.042 * S, matFrame, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_lower', [0, -(strutDrop - 0.18 * S), 0], [0, -(strutDrop - 0.08 * S), 0], 0.028 * S, matChrome, { parent: gearFrontPivot });
    const forkHalfX = L.tireW * 0.5 + 0.04 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_${sgn > 0 ? 'l' : 'r'}`, [0, -(strutDrop - 0.10 * S), 0], [sgn * forkHalfX, -strutDrop, 0], 0.022 * S, matFrame, { parent: gearFrontPivot });
    }
    makeStrutBetween('nose_axle_pin', [-forkHalfX, -strutDrop, 0], [forkHalfX, -strutDrop, 0], 0.024 * S, matChrome, { parent: gearFrontPivot });
    const wheelFrontPivot = mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -strutDrop, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5 },
        { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mainBay = makeMesh(`main_gear_bay_${side}`, makeRecessedPanel(0.36 * S, 0.10 * S, 0.56 * S, 0.04 * S, 0.07 * S, 0.01 * S, { upAxis: '-y' }), matShield);
        mainBay.position.set(sgn * L.mainGearX, L.bellyY + 0.02 * S, L.mainGearZ);
        fuselagePivot.add(mainBay);

        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, strutTopY, L.mainGearZ], {
            role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        const strutFootX = sgn * 0.06 * S;
        const wheelHubX = strutFootX + sgn * (L.tireW * 0.5 + 0.045 * S);
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.02 * S, 0], [strutFootX * 0.6, -(strutDrop * 0.55), 0], 0.046 * S, matFrame, { parent: gPivot });
        makeStrutBetween(`main_oleo_lower_${side}`, [strutFootX * 0.5, -(strutDrop * 0.45), 0], [strutFootX, -strutDrop, 0], 0.030 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`main_drag_brace_${side}`, [-sgn * 0.12 * S, 0.01 * S, 0.14 * S], [strutFootX * 0.8, -(strutDrop * 0.72), 0], 0.022 * S, matFrame, { parent: gPivot });
        makeStrutBetween(`main_axle_stub_${side}`, [strutFootX, -strutDrop, 0], [wheelHubX, -strutDrop, 0], 0.028 * S, matChrome, { parent: gPivot });

        const wPivot = mountPivotAtLocal(`wheel_${side}_pivot`, gPivot, [wheelHubX, -strutDrop, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 },
            { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    // Standard sockets & analytical colliders (5 total)
    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', nacelleOffsets.l, [0, 0, -0.96 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', nacelleOffsets.r, [0, 0, -0.96 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.bellyY + 0.16 * S, -L.halfL + 0.24 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(fuselageMesh, { name: 'col_dropship_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({ name: 'col_wing_l', type: 'box', parentNode: fuselagePivot, center: [1.54 * S, 1.18 * S, -0.44 * S], rot: [0, -0.22, -0.05], halfExtents: [0.74 * S, 0.14 * S, 0.56 * S], layer: 'vehicle' });
    addCollider({ name: 'col_wing_r', type: 'box', parentNode: fuselagePivot, center: [-1.54 * S, 1.18 * S, -0.44 * S], rot: [0, 0.22, 0.05], halfExtents: [0.74 * S, 0.14 * S, 0.56 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}