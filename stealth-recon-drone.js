// Asset: stealth_recon_drone | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (fuselage_pivot + retractable tricycle gear + EO/IR gimbal + ventral recon bay)
// Proportions: Low-observable cranked-kite stealth UAV with dorsal S-duct intake, optional canted V-tail, and 512px tactical markings

export const meta = {
    id: 'stealth_recon_drone',
    name: 'Stealth Reconnaissance Drone',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_uav', 'retractable_gear', 'openable_payload_bay', 'aimable_sensor_gimbal'],
    sceneTags: ['aircraft', 'drone', 'uav', 'stealth', 'reconnaissance', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ram', options: ['obsidian_ram', 'arctic_ghost', 'desert_sandstorm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        tailConfig: { type: 'select', group: 'structure', default: 'v_tail', options: ['v_tail', 'flying_wing'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian V-Tail', values: { colorway: 'obsidian_ram', accentColor: '', wingSpan: 4.8, tailConfig: 'v_tail', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Flying Wing', values: { colorway: 'arctic_ghost', accentColor: '', wingSpan: 4.0, tailConfig: 'flying_wing', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long-Endurance Open', values: { colorway: 'obsidian_ram', accentColor: '', wingSpan: 5.8, tailConfig: 'v_tail', openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Recon Sortie', values: { colorway: 'obsidian_ram', accentColor: '#00E5FF', wingSpan: 5.1, tailConfig: 'v_tail', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Wing Deployed', values: { colorway: 'desert_sandstorm', accentColor: '#FF9E2C', wingSpan: 4.5, tailConfig: 'flying_wing', openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_command_van', 'mobile_radar_array', 'stealth_interceptor_jet', 'portable_uav_ground_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeFuselageCockpitSection, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, makeStrutBetween, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ram', 'arctic_ghost', 'desert_sandstorm'], 'obsidian_ram');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 4.0, 5.8, 4.8);
    const tailConfig = pick(options.tailConfig, ['v_tail', 'flying_wing'], 'v_tail');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, tailConfig, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ram: { hull: '#343A44', panel: '#232830', trim: '#191D24', metal: '#8F9AA8', lens: '#0F1824', accent: '#00E5FF', exhaust: '#FF6B2B', decal: '#94A3B8' },
        arctic_ghost: { hull: '#CFD8E2', panel: '#9BA7B6', trim: '#2E3540', metal: '#B8C4D0', lens: '#102030', accent: '#38BDF8', exhaust: '#FF8A3D', decal: '#334155' },
        desert_sandstorm: { hull: '#A99679', panel: '#86755D', trim: '#2B2824', metal: '#9E978B', lens: '#1A1C1E', accent: '#FF9E2C', exhaust: '#FF7033', decal: '#3F362B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ram;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        wingSpan: wingSpanVal * S,
        halfSpan: wingSpanVal * 0.5 * S,
        fuselageLen: 3.45 * S,
        noseZ: 1.82 * S,
        tailZ: -1.63 * S,
        bellyY: 0.58 * S,
        chineY: 0.72 * S,
        deckY: 0.94 * S,
        crownY: 1.08 * S,
        rWheel: 0.16 * S,
        rNoseWheel: 0.13 * S,
        tireW: 0.095 * S,
        noseTireW: 0.08 * S,
        noseGearZ: 1.14 * S,
        mainGearZ: -0.34 * S,
        mainGearX: 0.74 * S,
        gimbalZ: 1.38 * S,
        rGimbal: 0.145 * S,
        bayFrontZ: 0.42 * S,
        bayRearZ: -0.58 * S,
        bayHalfW: 0.25 * S,
        exhaustY: 0.80 * S,
        exhaustZ: -1.62 * S,
        wingRootX: 0.44 * S,
        wingMidX: wingSpanVal * 0.27 * S,
        wingTipX: wingSpanVal * 0.5 * S,
        wingRootZ: 0.14 * S,
        wingMidZ: -0.42 * S,
        wingTipZ: -1.04 * S
    });

    const matHull = makeMat('mat_drone_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.12,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matPanel = makeMat('mat_drone_panel', 'secondary_trim', {
        color: pal.panel, roughness: 0.66, metalness: 0.08,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.10, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_drone_chrome', 'metal_hardware', {
        color: '#D5DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_drone_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_drone_rim', 'metal_hardware', {
        color: '#7E8794', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_drone_brake', 'metal_hardware', {
        color: '#5C6470', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_drone_optic_glass', 'glass_clear', {
        color: '#78C8F0', roughness: 0.08, metalness: 0.24, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matLensCore = makeMat('mat_drone_lens_core', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.42
    });
    const matAccent = makeMat('mat_drone_accent_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.06,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.32, nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_drone_nav_red', 'emissive_core', {
        color: '#FF3347', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3347', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF3347', dayEmissiveIntensity: 0.28, nightEmissive: '#FF3347', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_drone_nav_green', 'emissive_core', {
        color: '#22E584', roughness: 0.14, metalness: 0.04,
        emissive: '#22E584', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#22E584', dayEmissiveIntensity: 0.28, nightEmissive: '#22E584', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matExhaust = makeMat('mat_drone_exhaust_glow', 'emissive_core', {
        color: pal.exhaust, roughness: 0.20, metalness: 0.10,
        emissive: pal.exhaust, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.exhaust, dayEmissiveIntensity: 0.35, nightEmissive: pal.exhaust, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const dorsalDecalMat = makeCanvasDecal('decal_drone_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = 5;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(24, 96);
        ctx.lineTo(w - 24, 96);
        ctx.stroke();
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UAV-09 // RECON', w * 0.5, 62, w - 72);
        ctx.lineWidth = 4;
        for (let i = 0; i < 3; i++) {
            const y = 148 + i * 28;
            ctx.beginPath();
            ctx.moveTo(w * 0.26, y + 18);
            ctx.lineTo(w * 0.5, y);
            ctx.lineTo(w * 0.74, y + 18);
            ctx.stroke();
        }
        ctx.font = 'bold 26px monospace';
        ctx.fillText('NO STEP - RAM COATING', w * 0.5, h - 54, w - 72);
    }, { width: 512, height: 320, roughness: 0.58, metalness: 0.08 });

    const wingDecalMat = makeCanvasDecal('decal_drone_wing_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 36);
        ctx.lineTo(w - 36, h * 0.5);
        ctx.lineTo(w * 0.5, h - 36);
        ctx.lineTo(36, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('09', w * 0.5, h * 0.5 + 2, 72);
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.08 });

    const bayTelemetryMat = makeCanvasDecal('decal_bay_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.fillStyle = accentHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SAR // EO-IR LINK', 28, 52, w - 56);
        ctx.fillText('ALT 18.4 KM  LOCK', 28, 98, w - 56);
        for (let i = 0; i < 6; i++) {
            const bh = 22 + ((i * 19) % 44);
            ctx.fillRect(32 + i * 42, h - 26 - bh, 26, bh);
        }
    }, {
        width: 320, height: 220, transparent: false, roughness: 0.22, metalness: 0.1,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.4,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.4, nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ram;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
        if (matByName.mat_drone_panel) matByName.mat_drone_panel.color.set(p.panel);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_accent_glow) {
            matByName.mat_drone_accent_glow.color.set(ax);
            setDayEmissive(matByName.mat_drone_accent_glow, ax, 0.32);
            setNightEmissive(matByName.mat_drone_accent_glow, ax, 1.55);
        }
        if (matByName.mat_drone_exhaust_glow) {
            matByName.mat_drone_exhaust_glow.color.set(p.exhaust);
            setDayEmissive(matByName.mat_drone_exhaust_glow, p.exhaust, 0.35);
            setNightEmissive(matByName.mat_drone_exhaust_glow, p.exhaust, 1.45);
        }
        if (matByName.decal_bay_telemetry) {
            setDayEmissive(matByName.decal_bay_telemetry, ax, 0.4);
            setNightEmissive(matByName.decal_bay_telemetry, ax, 1.15);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-15, 15], z: [-25, 25] }
    }));

    const sNoseTip = makeFuselageCockpitSection(0.06 * S, 0.72 * S, 0.72 * S, 0.66 * S, 0.02 * S, { closed: true, crownY: 0.74 * S, chineY: 0.69 * S });
    const sNose = makeFuselageCockpitSection(0.32 * S, 0.84 * S, 0.84 * S, 0.60 * S, 0.14 * S, { closed: true, crownY: 0.90 * S, chineY: 0.71 * S });
    const sFwd = makeFuselageCockpitSection(0.56 * S, 0.95 * S, 0.95 * S, 0.58 * S, 0.24 * S, { closed: true, crownY: 1.07 * S, chineY: 0.73 * S });
    const sMid = makeFuselageCockpitSection(0.68 * S, 0.97 * S, 0.97 * S, 0.58 * S, 0.28 * S, { closed: true, crownY: 1.10 * S, chineY: 0.74 * S });
    const sAft = makeFuselageCockpitSection(0.56 * S, 0.92 * S, 0.92 * S, 0.62 * S, 0.24 * S, { closed: true, crownY: 1.01 * S, chineY: 0.74 * S });
    const sTail = makeFuselageCockpitSection(0.34 * S, 0.84 * S, 0.84 * S, 0.69 * S, 0.16 * S, { closed: true, crownY: 0.88 * S, chineY: 0.76 * S });

    const fuselageGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, 0, L.tailZ],
            [0, 0, -0.92 * S],
            [0, 0, -0.10 * S],
            [0, 0, 0.78 * S],
            [0, 0, 1.42 * S],
            [0, 0, L.noseZ]
        ],
        [
            { t: 0.0, profile: sTail, scale: 1.0 },
            { t: 0.20, profile: sAft, scale: 1.0 },
            { t: 0.44, profile: sMid, scale: 1.0 },
            { t: 0.70, profile: sFwd, scale: 1.0 },
            { t: 0.89, profile: sNose, scale: 1.0 },
            { t: 1.0, profile: sNoseTip, scale: 1.0 }
        ],
        { tubularSeg: 26, radialSeg: 10, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
    ), 0.14);
    const fuselageMesh = markNamedPart(makeMesh('stealth_fuselage', fuselageGeo, matHull));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const intakeSpineGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, 0.96 * S, -1.24 * S],
            [0, 1.06 * S, -0.40 * S],
            [0, 1.08 * S, 0.42 * S],
            [0, 1.00 * S, 0.86 * S]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.24 * S },
            { t: 0.36, profile: 'd_trim', scaleX: 0.19 * S, scaleY: 0.34 * S },
            { t: 0.78, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.32 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.26 * S }
        ],
        { tubularSeg: 16, radialSeg: 12, closed: true, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ), 0.12);
    const dorsalSpineMesh = markNamedPart(makeMesh('dorsal_sduct_spine', intakeSpineGeo, matPanel));
    fuselagePivot.add(dorsalSpineMesh);
    intakeSpineGeo.dispose();

    const intakeMouth = makeMesh('dorsal_intake_mouth', makeRecessedPanel(0.46 * S, 0.14 * S, 0.14 * S, 0.026 * S, 0.08 * S, 0.008 * S), matTrim);
    intakeMouth.position.set(0, 1.02 * S, 0.84 * S);
    const intakeSplitter = makeMesh('dorsal_intake_splitter', makeRoundedBox(0.03 * S, 0.11 * S, 0.15 * S, 0.006 * S, 1, 2.4), matMetal);
    intakeSplitter.position.set(0, 1.02 * S, 0.86 * S);
    const intakeLip = makeMesh('dorsal_intake_lip', makeRoundedBox(0.48 * S, 0.028 * S, 0.12 * S, 0.006 * S, 1, 2.4), matHull);
    intakeLip.position.set(0, 1.09 * S, 0.88 * S);
    fuselagePivot.add(intakeMouth, intakeSplitter, intakeLip);

    const noseRadomeRing = makeMesh('nose_radome_seam', makeRoundedBox(0.42 * S, 0.12 * S, 0.06 * S, 0.015 * S, 2, 2.4), matPanel);
    noseRadomeRing.position.set(0, 0.74 * S, 1.46 * S);
    fuselagePivot.add(noseRadomeRing);

    const exhaustHousing = makeMesh('stealth_exhaust_nozzle', makeRecessedPanel(0.54 * S, 0.15 * S, 0.14 * S, 0.028 * S, 0.085 * S, 0.008 * S), matTrim);
    exhaustHousing.rotation.y = Math.PI;
    exhaustHousing.position.set(0, L.exhaustY, L.exhaustZ);
    const exhaustCore = makeMesh('stealth_exhaust_core', makeRoundedBox(0.40 * S, 0.065 * S, 0.035 * S, 0.01 * S, 1, 2.5), matExhaust, false);
    exhaustCore.position.set(0, L.exhaustY, L.exhaustZ - 0.022 * S);
    const beaverTailPts = [
        [-0.32 * S, 0.0], [0.32 * S, 0.0],
        [0.24 * S, -0.22 * S], [0.0, -0.14 * S], [-0.24 * S, -0.22 * S]
    ];
    const beaverTailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beaverTailPts, 0.026 * S, 0.005 * S, { axis: 'y' }), 0.12);
    const beaverTail = makeMesh('exhaust_beavertail_shield', beaverTailGeo, matPanel);
    beaverTail.position.set(0, L.exhaustY - 0.075 * S, L.exhaustZ - 0.01 * S);
    fuselagePivot.add(exhaustHousing, exhaustCore, beaverTail);
    beaverTailGeo.dispose();

    const wingMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            [
                [sgn * L.wingRootX, 0.74 * S, L.wingRootZ],
                [sgn * L.wingMidX, 0.75 * S, L.wingMidZ],
                [sgn * L.wingTipX, 0.78 * S, L.wingTipZ]
            ],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.18 * S, chord: 1.48 * S },
                { t: 0.48, profile: 'airfoil', thickness: 0.11 * S, chord: 0.96 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.42 * S }
            ],
            { tubularSeg: 14, radialSeg: 14, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        ), 0.12);
        const wMesh = markNamedPart(makeMesh(`stealth_wing_${side}`, wingGeo, matHull));
        fuselagePivot.add(wMesh);
        wingMeshes[side] = wMesh;
        wingGeo.dispose();

        const rootStrake = makeMesh(`wing_root_strake_${side}`, makeRoundedBox(0.24 * S, 0.055 * S, 0.92 * S, 0.012 * S, 2, 2.5), matPanel);
        rootStrake.position.set(sgn * (L.wingRootX + 0.14 * S), 0.79 * S, 0.08 * S);
        rootStrake.rotation.y = sgn * 0.16;
        fuselagePivot.add(rootStrake);

        const tipPodGeo = makeLatheProfile([
            [0, -0.30 * S], [0.032 * S, -0.24 * S], [0.044 * S, -0.06 * S],
            [0.044 * S, 0.18 * S], [0.022 * S, 0.28 * S], [0, 0.34 * S]
        ], 10);
        tipPodGeo.rotateX(Math.PI * 0.5);
        const tipPod = makeMesh(`wingtip_esm_pod_${side}`, tipPodGeo, matPanel);
        tipPod.position.set(sgn * (L.wingTipX + 0.01 * S), 0.78 * S, L.wingTipZ - 0.02 * S);
        fuselagePivot.add(tipPod);
        tipPodGeo.dispose();

        const navLight = makeMesh(`wingtip_nav_light_${side}`, makeRoundedBox(0.036 * S, 0.024 * S, 0.095 * S, 0.008 * S, 1, 2.5), side === 'l' ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.wingTipX + 0.035 * S), 0.785 * S, L.wingTipZ + 0.10 * S);
        fuselagePivot.add(navLight);

        const slimeStrip = makeMesh(`wing_formation_strip_${side}`, makeRoundedBox(0.32 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 2.4), matAccent, false);
        slimeStrip.position.set(sgn * (L.wingMidX * 0.92), 0.805 * S, L.wingMidZ + 0.05 * S);
        slimeStrip.rotation.y = sgn * 0.42;
        fuselagePivot.add(slimeStrip);

        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * (L.wingMidX * 1.12), 0.76 * S, L.wingMidZ - 0.46 * S], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, sgn * 0.42, 0] });
        const ailBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.032 * S, 0.18 * S, 0.008 * S, 2, 2.4)), matPanel);
        ailBlade.position.set(0, 0, -0.07 * S);
        ailOffset.add(ailBlade);
    }

    if (tailConfig === 'v_tail') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const finBaseX = sgn * 0.36 * S;
            const finTipX = sgn * 0.82 * S;
            const finGeo = bakeConvexEdgeHighlight(makeLoftSurface(
                [
                    [finBaseX, 0.84 * S, -1.04 * S],
                    [finTipX, 1.44 * S, -1.48 * S]
                ],
                [
                    { t: 0.0, profile: 'airfoil', thickness: 0.068 * S, chord: 0.78 * S },
                    { t: 1.0, profile: 'airfoil', thickness: 0.034 * S, chord: 0.34 * S }
                ],
                { tubularSeg: 10, radialSeg: 12, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
            ), 0.12);
            fuselagePivot.add(markNamedPart(makeMesh(`vtail_fin_${side}`, finGeo, matHull)));
            finGeo.dispose();

            const rudPivot = markNamedPart(mountPivotAtLocal(`rudder_${side}_pivot`, fuselagePivot, [sgn * 0.58 * S, 1.12 * S, -1.46 * S], {
                role: 'control_surface', axes: ['y'], limitsDeg: { y: [-24, 24] }
            }));
            const rudOffset = makeOffsetGroup(rudPivot, `rudder_${side}_offset`, { rot: [0.46, 0, -sgn * 0.64] });
            const rudBlade = makeMesh(`rudder_blade_${side}`, makeRoundedBox(0.028 * S, 0.42 * S, 0.14 * S, 0.006 * S, 1, 2.4), matPanel);
            rudBlade.position.set(0, 0, -0.055 * S);
            rudOffset.add(rudBlade);
        }
    } else {
        const splitBrakeL = makeMesh('flying_wing_drag_rudder_l', makeRoundedBox(0.28 * S, 0.042 * S, 0.16 * S, 0.008 * S, 1, 2.4), matTrim);
        splitBrakeL.position.set(L.wingTipX * 0.82, 0.78 * S, L.wingTipZ - 0.10 * S);
        splitBrakeL.rotation.y = 0.42;
        const splitBrakeR = makeMesh('flying_wing_drag_rudder_r', makeRoundedBox(0.28 * S, 0.042 * S, 0.16 * S, 0.008 * S, 1, 2.4), matTrim);
        splitBrakeR.position.set(-L.wingTipX * 0.82, 0.78 * S, L.wingTipZ - 0.10 * S);
        splitBrakeR.rotation.y = -0.42;
        fuselagePivot.add(splitBrakeL, splitBrakeR);
    }

    const sarFairing = makeMesh('port_sar_cheek_fairing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.74 * S, 0.022 * S, 2, 2.4)), matPanel);
    sarFairing.position.set(0.56 * S, 0.70 * S, 0.36 * S);
    sarFairing.rotation.y = 0.12;
    const satcomBladePts = [[0, 0], [0.22 * S, 0], [0.14 * S, 0.16 * S], [0.02 * S, 0.16 * S]];
    const satcomGeo = makeBeveledExtrude(satcomBladePts, 0.022 * S, 0.004 * S, { axis: 'x' });
    const satcomBlade = makeMesh('starboard_satcom_blade', satcomGeo, matTrim);
    satcomBlade.position.set(-0.22 * S, 1.00 * S, 0.06 * S);
    satcomGeo.dispose();
    const pitotMast = makeStrutBetween('starboard_pitot_mast', [-0.26 * S, 0.73 * S, 1.24 * S], [-0.36 * S, 0.73 * S, 1.26 * S], 0.009 * S, matChrome, { parent: fuselagePivot, embed: 0.015 * S });
    const pitotNeedle = makeStrutBetween('starboard_pitot_probe', [-0.36 * S, 0.73 * S, 1.24 * S], [-0.36 * S, 0.73 * S, 1.50 * S], [0.009 * S, 0.004 * S], matChrome, { parent: fuselagePivot, embed: 0.01 * S });
    const refuelHatch = makeMesh('dorsal_datalink_hatch', makeRecessedPanel(0.20 * S, 0.04 * S, 0.24 * S, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }), matPanel);
    refuelHatch.position.set(0.16 * S, 1.04 * S, -0.56 * S);
    const dorsalStrobe = makeMesh('dorsal_anti_collision_beacon', makeRoundedBox(0.055 * S, 0.026 * S, 0.075 * S, 0.008 * S, 1, 2.4), matAccent, false);
    dorsalStrobe.position.set(0, 1.18 * S, -0.18 * S);
    fuselagePivot.add(sarFairing, satcomBlade, refuelHatch, dorsalStrobe);
    void pitotMast;
    void pitotNeedle;

    const sensorYawPivot = markNamedPart(mountPivotAtLocal('sensor_turret_pivot', fuselagePivot, [0, L.bellyY + 0.02 * S, L.gimbalZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const gimbalNeck = makeMesh('sensor_gimbal_collar', makeLatheProfile([
        [0, -0.06 * S], [0.11 * S, -0.06 * S], [0.125 * S, 0.0], [0.135 * S, 0.05 * S], [0, 0.05 * S]
    ], 12), matTrim);
    sensorYawPivot.add(gimbalNeck);

    const sensorPitchPivot = markNamedPart(mountPivotAtLocal('sensor_pitch_pivot', sensorYawPivot, [0, -0.11 * S, 0], {
        role: 'sensor_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 75] }
    }));
    const pitchOffset = makeOffsetGroup(sensorPitchPivot, 'sensor_pitch_offset', { rot: [openAmount * 0.35, 0, 0] });
    const gimbalBallGeo = makeLatheProfile([
        [0, -L.rGimbal], [L.rGimbal * 0.72, -L.rGimbal * 0.72], [L.rGimbal, 0],
        [L.rGimbal * 0.76, L.rGimbal * 0.68], [0, L.rGimbal * 0.95]
    ], 16);
    const gimbalBall = markNamedPart(makeMesh('eoir_gimbal_housing', gimbalBallGeo, matPanel));
    const opticBezel = makeMesh('eoir_optic_bezel', makeRecessedPanel(0.15 * S, 0.11 * S, 0.05 * S, 0.016 * S, 0.024 * S, 0.006 * S), matTrim);
    opticBezel.position.set(0, -0.01 * S, L.rGimbal * 0.86);
    const primaryLensGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.02 * S], [0.036 * S, 0.028 * S], [0, 0.03 * S]], 12);
    primaryLensGeo.rotateX(Math.PI * 0.5);
    const primaryLens = makeMesh('eoir_thermal_lens', primaryLensGeo, matLensCore);
    primaryLens.position.set(0.028 * S, -0.01 * S, L.rGimbal * 0.88);
    const lensGlass = makeMesh('eoir_lens_glass', makeRoundedBox(0.115 * S, 0.075 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlass, false);
    lensGlass.position.set(0, -0.01 * S, L.rGimbal * 0.99);
    const laserRing = makeMesh('eoir_laser_designator', makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.008 * S, 1, 2.4), matAccent, false);
    laserRing.position.set(-0.038 * S, -0.01 * S, L.rGimbal * 0.94);
    pitchOffset.add(gimbalBall, opticBezel, primaryLens, lensGlass, laserRing);
    gimbalBallGeo.dispose();
    primaryLensGeo.dispose();

    const bayRecess = makeMesh('ventral_recon_bay', makeRecessedPanel(L.bayHalfW * 2.0, 0.14 * S, L.bayFrontZ - L.bayRearZ, 0.032 * S, 0.10 * S, 0.008 * S, { upAxis: '-y' }), matTrim);
    bayRecess.position.set(0, L.bellyY + 0.06 * S, (L.bayFrontZ + L.bayRearZ) * 0.5);
    const bayCorePod = makeMesh('bay_sar_scanner_pod', makeRoundedBox(0.24 * S, 0.08 * S, 0.62 * S, 0.016 * S, 2, 2.4), matMetal);
    bayCorePod.position.set(0, L.bellyY + 0.065 * S, (L.bayFrontZ + L.bayRearZ) * 0.5);
    const bayLightStrip = makeMesh('bay_status_bar', makeRoundedBox(0.18 * S, 0.018 * S, 0.06 * S, 0.004 * S, 1, 2.4), matAccent, false);
    bayLightStrip.position.set(0, L.bellyY + 0.022 * S, L.bayFrontZ - 0.16 * S);
    fuselagePivot.add(bayRecess, bayCorePod, bayLightStrip);
    mountSurfaceDecal('decal_bay_screen', bayCorePod, bayTelemetryMat, [0.19 * S, 0.28 * S], { face: '-y', surfaceOffset: 0.004 * S, parent: fuselagePivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayDoorPivot = markNamedPart(mountPivotAtLocal(`bay_door_${side}_pivot`, fuselagePivot, [sgn * L.bayHalfW, L.bellyY + 0.005 * S, (L.bayFrontZ + L.bayRearZ) * 0.5], {
            role: 'bay_door', axes: ['z'], limitsDeg: { z: side === 'l' ? [-95, 0] : [0, 95] }, defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(bayDoorPivot, `bay_door_${side}_offset`, { rot: [0, 0, -sgn * openAmount * 1.48] });
        const doorLeaf = makeMesh(`bay_door_leaf_${side}`, makeRoundedBox(L.bayHalfW - 0.008 * S, 0.022 * S, L.bayFrontZ - L.bayRearZ - 0.02 * S, 0.005 * S, 1, 2.4), matHull);
        doorLeaf.position.set(-sgn * (L.bayHalfW * 0.5), 0, 0);
        doorOffset.add(doorLeaf);
    }

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.02 * S, L.noseGearZ], {
        role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    const noseDrop = L.bellyY + 0.02 * S - L.rNoseWheel;
    makeStrutBetween('nose_oleo_upper', [0, 0.03 * S, 0], [0, -noseDrop * 0.58, -0.02 * S], 0.024 * S, matTrim, { parent: gearFrontPivot, embed: 0.015 * S });
    makeStrutBetween('nose_oleo_piston', [0, -noseDrop * 0.54, -0.02 * S], [0, -noseDrop, -0.02 * S], 0.016 * S, matChrome, { parent: gearFrontPivot, embed: 0.012 * S });
    makeStrutBetween('nose_drag_brace', [0, 0.01 * S, -0.14 * S], [0, -noseDrop * 0.52, -0.02 * S], 0.012 * S, matMetal, { parent: gearFrontPivot, embed: 0.015 * S });
    makeStrutBetween('nose_fork_l', [0, -noseDrop * 0.72, -0.02 * S], [L.noseTireW * 0.78, -noseDrop, 0], 0.011 * S, matMetal, { parent: gearFrontPivot, embed: 0.012 * S });
    makeStrutBetween('nose_fork_r', [0, -noseDrop * 0.72, -0.02 * S], [-L.noseTireW * 0.78, -noseDrop, 0], 0.011 * S, matMetal, { parent: gearFrontPivot, embed: 0.012 * S });
    makeStrutBetween('nose_axle_pin', [-L.noseTireW * 0.78, -noseDrop, 0], [L.noseTireW * 0.78, -noseDrop, 0], 0.013 * S, matChrome, { parent: gearFrontPivot, embed: 0.008 * S });
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matMetal });

    const mainDrop = L.bellyY + 0.08 * S - L.rWheel;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, L.bellyY + 0.08 * S, L.mainGearZ], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 90] }
        }));
        const axleOutX = sgn * (L.tireW * 0.85);
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.04 * S, 0], [0, -mainDrop * 0.56, 0], 0.028 * S, matTrim, { parent: gearPivot, embed: 0.018 * S });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainDrop * 0.52, 0], [0, -mainDrop, 0], 0.019 * S, matChrome, { parent: gearPivot, embed: 0.015 * S });
        makeStrutBetween(`main_drag_brace_${side}`, [-sgn * 0.14 * S, 0.02 * S, 0.10 * S], [0, -mainDrop * 0.50, 0], 0.013 * S, matMetal, { parent: gearPivot, embed: 0.015 * S });
        makeStrutBetween(`main_axle_stub_${side}`, [0, -mainDrop, 0], [axleOutX, -mainDrop, 0], 0.018 * S, matChrome, { parent: gearPivot, embed: 0.014 * S });
        const gearDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.024 * S, 0.24 * S, 0.28 * S, 0.006 * S, 1, 2.4), matHull);
        gearDoor.position.set(-sgn * 0.055 * S, -mainDrop * 0.36, 0);
        gearPivot.add(gearDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [axleOutX, -mainDrop, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matMetal });
    }

    mountSurfaceDecal('decal_dorsal_livery', dorsalSpineMesh, dorsalDecalMat, [0.40 * S, 0.26 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.12 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_wing_l_insignia', wingMeshes.l, wingDecalMat, [0.32 * S, 0.32 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [-0.08 * S, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_wing_r_insignia', wingMeshes.r, wingDecalMat, [0.32 * S, 0.32 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0.08 * S, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
    });

    addSocket('turret_muzzle', sensorPitchPivot, [0, -0.01 * S, L.rGimbal + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', fuselagePivot, [0, L.exhaustY, L.exhaustZ - 0.05 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('payload_slot', fuselagePivot, [0, L.bellyY + 0.04 * S, (L.bayFrontZ + L.bayRearZ) * 0.5], [0, 0, 0], { accepts: ['projectile', 'prop_small'] });

    addAutoCollider(fuselageMesh, { name: 'col_drone_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_drone_wing_l', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [L.wingMidX * 1.05, 0.76 * S, L.wingMidZ - 0.05 * S],
        halfExtents: [L.halfSpan * 0.44, 0.09 * S, 0.46 * S],
        rot: [0, 0.42, 0]
    });
    addCollider({
        name: 'col_drone_wing_r', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [-L.wingMidX * 1.05, 0.76 * S, L.wingMidZ - 0.05 * S],
        halfExtents: [L.halfSpan * 0.44, 0.09 * S, 0.46 * S],
        rot: [0, -0.42, 0]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wingSpan: Number(L.wingSpan.toFixed(4)), wheelRadius: Number(L.rWheel.toFixed(4)) }
    });
}