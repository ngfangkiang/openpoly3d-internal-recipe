// Asset: balaclava_tactical_hood | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | rigClass: handheld_showcase (static headwear attachment)
// Design style: vinyl_chibi, snug protective balaclava with customized fabric folds and eye-aperture trim.

export const meta = {
    id: 'balaclava_tactical_hood',
    name: 'Tactical Balaclava Hood',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket_head_top', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_headwear', 'fabric_customization', 'hair_occlusion'],
    sceneTags: ['tactical', 'cozy', 'headwear', 'accessory', 'vinyl_chibi', 'ninja'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    placement_metadata: {
        hairOcclusion: 'hide_hair' // Completely hides the crown and back hair to prevent intersection spikes
    },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'woodland_green', 'desert_tan', 'cozy_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.94, max: 1.12, step: 0.03 },
        showMouthSeam: { type: 'boolean', group: 'structure', default: true },
        hasBreathingFilter: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Black', values: { colorway: 'tactical_black', accentColor: '', fitClearance: 1.0, showMouthSeam: true, hasBreathingFilter: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snug Under-Helmet', values: { colorway: 'tactical_black', accentColor: '', fitClearance: 0.94, showMouthSeam: false, hasBreathingFilter: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Operator', values: { colorway: 'woodland_green', accentColor: '#D4A24C', fitClearance: 1.12, showMouthSeam: true, hasBreathingFilter: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Infiltrator', values: { colorway: 'tactical_black', accentColor: '#00E5FF', fitClearance: 1.0, showMouthSeam: true, hasBreathingFilter: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Nomad', values: { colorway: 'desert_tan', accentColor: '#C93B4B', fitClearance: 1.05, showMouthSeam: false, hasBreathingFilter: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stealth_tactical_goggles', 'operator_chest_rig', 'ballistic_helmet_chibi', 'recon_tactical_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        evalWearableClearance, makeHelmetShell, makeHelmetVisor, makeHoodShell,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    // 1. Resolve and set configuration options
    const colorway = pick(options.colorway, ['tactical_black', 'woodland_green', 'desert_tan', 'cozy_cream'], 'tactical_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fitClearance = clamp(options.fitClearance, 0.94, 1.12, 1.0);
    const showMouthSeam = options.showMouthSeam !== undefined ? Boolean(options.showMouthSeam) : true;
    const hasBreathingFilter = options.hasBreathingFilter !== undefined ? Boolean(options.hasBreathingFilter) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fitClearance, showMouthSeam, hasBreathingFilter, nightMode, scale: S });

    // 2. Define Master Color Palettes
    const PALETTES = {
        tactical_black: { fabric: '#2E333B', seam: '#1E222A', hardware: '#3A414A', filter: '#1A1C23', accent: '#D4A24C' },
        woodland_green: { fabric: '#3B5C43', seam: '#2A3F30', hardware: '#525964', filter: '#232A23', accent: '#D4A24C' },
        desert_tan: { fabric: '#C8A273', seam: '#9B7955', hardware: '#3A414A', filter: '#2E333B', accent: '#C93B4B' },
        cozy_cream: { fabric: '#EEF5FB', seam: '#DCE4EC', hardware: '#B8C4D0', filter: '#7A828E', accent: '#FF8A80' }
    };

    const pal = PALETTES[colorway] || PALETTES.tactical_black;
    const accentHex = resolveHex(accentColor, pal.accent);

    // 3. Layout Metrics configured for standard 1.75m Chibi-Proportions character
    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        wallThickness: 0.012 * S,
        expandFactor: 0.016 * S * fitClearance,
        filterR: 0.026 * S,
        filterThick: 0.015 * S
    });

    // 4. Material definition with vinyl_chibi compliant roughness spread
    const matFabric = makeMat('mat_balaclava_fabric', 'primary_surface', {
        color: pal.fabric,
        roughness: 0.88, // Soft fabric matte texture
        metalness: 0.01,
        microKind: 'cloth_fold'
    });

    const matSeam = makeMat('mat_balaclava_seam', 'secondary_trim', {
        color: pal.seam,
        roughness: 0.78,
        metalness: 0.02
    });

    const matHardware = makeMat('mat_balaclava_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.32,
        metalness: 0.58,
        hdrMetalness: 0.88
    });

    const matAccent = makeMat('mat_balaclava_accent', 'emissive_core', {
        color: accentHex,
        roughness: 0.22,
        metalness: 0.15,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.2,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    // Style updater registration for multi-colorway support
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_black;
        const curAccent = rHex(applied.accentColor, p.accent);

        if (matByName.mat_balaclava_fabric) matByName.mat_balaclava_fabric.color.set(p.fabric);
        if (matByName.mat_balaclava_seam) matByName.mat_balaclava_seam.color.set(p.seam);
        if (matByName.mat_balaclava_hardware) matByName.mat_balaclava_hardware.color.set(p.hardware);
        if (matByName.mat_balaclava_accent) {
            matByName.mat_balaclava_accent.color.set(curAccent);
            setDayEmissive(matByName.mat_balaclava_accent, curAccent, 0.2);
            setNightEmissive(matByName.mat_balaclava_accent, curAccent, 1.4);
        }
    });

    // 5. Envelope clearance validation
    const clr = evalWearableClearance('helmet', { headH: L.headH, fitClearance });

    // Pivot root aligned perfectly at head socket root
    const wearableRoot = K.makeGroup('balaclava_hood_root');
    animGroup.add(wearableRoot);

    // Assembly offset downwards so it encases the head Pivot perfectly
    const headShiftGroup = K.makeOffsetGroup(wearableRoot, 'head_shift_group', [0, 0, 0], [0, -L.headH * 0.48, 0]);

    // 6. PRIMARY GEOMETRY: Sculpting the Balaclava hood shell
    // Uses the high-performance double-walled makeHelmetShell macro configured for a snug tactical fabric cowl
    const hoodGeo = makeHelmetShell(L.headH, {
        style: 'open_face', // Open aperture style for eyes/mouth mapping
        expand: L.expandFactor,
        wallThick: L.wallThickness,
        faceOpenHalfWDeg: 52, // Secure tight visual profile around eyes
        faceTopElevDeg: 15,
        faceBotElevDeg: -8,
        cheekDamp: 0.85,
        napeFlare: 0.03 * S,
        segA: 24,
        segR: 16
    });

    const hoodMesh = markNamedPart(makeMesh('balaclava_hood_base', hoodGeo, matFabric));
    headShiftGroup.add(hoodMesh);

    // 7. SECONDARY GEOMETRY: Eye Aperture Trim & Collar Ring
    // Thickened lining surrounding the face/eyes opening
    const visorRimGeo = makeHelmetVisor(L.headH, {
        visorStyle: 'tactical_armored',
        style: 'open_face',
        expand: L.expandFactor + 0.005 * S,
        visorThick: 0.014 * S,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 15,
        faceBotElevDeg: -8,
        cheekDamp: 0.85,
        segA: 24,
        segR: 16
    });

    const visorRim = makeMesh('balaclava_eye_trim', visorRimGeo, matSeam);
    headShiftGroup.add(visorRim);

    // Neck Collar Roll - secures snug neck sealing and breaks symmetry
    const neckRollGeo = makeLatheProfile([
        [0.0, -0.06 * S],
        [0.10 * S * fitClearance, -0.05 * S],
        [0.11 * S * fitClearance, -0.01 * S],
        [0.095 * S * fitClearance, 0.02 * S],
        [0.0, 0.03 * S]
    ], 20);
    const neckRoll = makeMesh('balaclava_neck_cuff', neckRollGeo, matFabric);
    neckRoll.position.set(0, -0.05 * S, 0);
    headShiftGroup.add(neckRoll);

    // 8. ASYMMETRICAL & STRUCTURAL DETAILS (Tertiary Pass)
    // Front stitch seam details
    if (showMouthSeam) {
        const seamCurvePoints = [
            new THREE.Vector3(0, L.headH * 0.15, L.headRz * 1.1),
            new THREE.Vector3(0, L.headH * 0.28, L.headRz * 1.08),
            new THREE.Vector3(0, L.headH * 0.40, L.headRz * 1.02)
        ];
        const seamTubeGeo = makeTaperedTube(seamCurvePoints.map(p => [p.x, p.y, p.z]), [0.006 * S, 0.004 * S, 0.004 * S], 8, 6);
        const frontSeam = makeMesh('balaclava_seam_line', seamTubeGeo, matSeam);
        headShiftGroup.add(frontSeam);
        seamTubeGeo.dispose();
    }

    // Tactical air-exhaust respirator/breathing valve on left cheek (asymmetric detail)
    if (hasBreathingFilter) {
        const filterPivot = K.mountPivotAtLocal('breathing_filter_pivot', headShiftGroup, [-L.headRx * 0.72, L.headH * 0.22, L.headRz * 0.76], {
            role: 'static_attachment'
        });
        filterPivot.rotation.set(0.2, -0.6, -0.1);

        const filterBaseGeo = makeRoundedBox(L.filterR * 2, L.filterR * 2, L.filterThick, 0.008 * S, 2, 2.2);
        const filterBase = makeMesh('filter_canister', filterBaseGeo, matHardware);
        filterPivot.add(filterBase);

        // Tech accent grid / glow core
        const coreGeo = makeRoundedBox(L.filterR * 1.4, L.filterR * 1.4, L.filterThick * 0.4, 0.003 * S, 2, 2.0);
        const coreMesh = makeMesh('filter_glow_core', coreGeo, matAccent);
        coreMesh.position.set(0, 0, L.filterThick * 0.42);
        filterPivot.add(coreMesh);

        filterBaseGeo.dispose();
        coreGeo.dispose();
    }

    // 9. SOCKETS, COLLIDERS & REGISTRATION
    // Mount attachment socket on top of the hood so helmets, headbands, or goggles can snap over it cleanly
    addSocket('attach_root', wearableRoot, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair' // Set hard metadata rule
    });

    addSocket('goggles_mount', wearableRoot, [0, L.headH * 0.46, L.headRz * 1.06], [0, 0, 0], {
        accepts: ['face_wear', 'vfx_signifier']
    });

    // Integrated safety bounding colliders
    addAutoCollider(wearableRoot, { name: 'col_balaclava_hood', type: 'sphere', layer: 'equipment' });

    // 10. Clean-up and finalization
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            headClearance: Number((L.headH * 1.04).toFixed(4)),
            cowlHeight: Number((L.headH + 0.05 * S).toFixed(4)),
            cowlWidth: Number((L.headRx * 2 * fitClearance).toFixed(4))
        }
    });
}