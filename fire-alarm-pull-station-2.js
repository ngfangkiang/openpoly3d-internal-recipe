// Asset: fire_alarm_pull_station | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fire_alarm_pull_station',
    name: 'Fire Alarm Pull Station',
    pack: 'gameplay_trigger',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interactive_prop', 'kinetic_trap_trigger', 'wall_mounted_device'],
    sceneTags: ['safety', 'fire', 'alarm', 'industrial', 'trigger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_red', options: ['safety_red', 'hazard_yellow', 'industrial_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        housingDepth: { type: 'number', group: 'proportion', default: 0.12, min: 0.10, max: 0.16, step: 0.02 },
        pullAngleDeg: { type: 'number', group: 'proportion', default: 0.0, min: 0.0, max: 45.0, step: 5.0 },
        hasGlassShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Standard Safety Red', values: { colorway: 'safety_red', accentColor: '', housingDepth: 0.12, pullAngleDeg: 0.0, hasGlassShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Unshielded', values: { colorway: 'industrial_gray', accentColor: '', housingDepth: 0.10, pullAngleDeg: 0.0, hasGlassShield: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Max Heavy Duty Red', values: { colorway: 'safety_red', accentColor: '', housingDepth: 0.16, pullAngleDeg: 0.0, hasGlassShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Triggered Alarm Glow', values: { colorway: 'safety_red', accentColor: '#FF3B6B', housingDepth: 0.12, pullAngleDeg: 45.0, hasGlassShield: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Yellow Switch', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', housingDepth: 0.14, pullAngleDeg: 15.0, hasGlassShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fire_extinguisher_pickup', 'emergency_hazard_siren', 'industrial_control_panel', 'clinical_lab_pro_lever'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeOffsetGroup,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_red', 'hazard_yellow', 'industrial_gray'], 'safety_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const housingDepth = clamp(options.housingDepth, 0.10, 0.16, 0.12);
    const pullAngleDeg = clamp(options.pullAngleDeg, 0.0, 45.0, 0.0);
    const hasGlassShield = options.hasGlassShield !== undefined ? Boolean(options.hasGlassShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, housingDepth, pullAngleDeg, hasGlassShield, nightMode, scale: S });

    const PALETTES = {
        safety_red: { base: '#C93B4B', trim: '#FFFFFF', metal: '#B8C4D0', glow: '#FF3B6B' },
        hazard_yellow: { base: '#D4A24C', trim: '#2E333B', metal: '#3A414A', glow: '#FF9E2C' },
        industrial_gray: { base: '#525964', trim: '#EEF5FB', metal: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway });
    const L = strictLayout({ S, width: 0.36 * S, height: 0.48 * S, depth: housingDepth * S });

    // Enforce 5-tier Roughness Ladder
    const matBase = makeMat('mat_alarm_base', 'primary_surface', { color: pal.base, roughness: 0.35, metalness: 0.08 });
    const matTrim = makeMat('mat_alarm_trim', 'secondary_trim', { color: pal.trim, roughness: 0.40, metalness: 0.05 });
    const matMetal = makeMat('mat_alarm_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55 });
    const matGlass = makeMat('mat_alarm_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.35, transparent: true, opacity: 0.45 });
    const matGlow = makeMat('mat_alarm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alarm_base) matByName.mat_alarm_base.color.set(p.base);
        if (matByName.mat_alarm_trim) matByName.mat_alarm_trim.color.set(p.trim);
        if (matByName.mat_alarm_metal) matByName.mat_alarm_metal.color.set(p.metal);
        if (matByName.mat_alarm_glow) {
            matByName.mat_alarm_glow.color.set(g);
            setDayEmissive(matByName.mat_alarm_glow, g, 0.40);
            setNightEmissive(matByName.mat_alarm_glow, g, 1.80);
        }
    });

    // 1. Primary Housing Box (Wall Mounted)
    const housingY = L.height * 0.5;
    const mainBoxGeo = makeRoundedBox(L.width, L.height, L.depth, 0.035 * S, 3, roleProfile.smoothness);
    const mainBox = markNamedPart(makeMesh('alarm_housing', mainBoxGeo, matBase));
    mainBox.position.set(0, housingY, -L.depth * 0.5);
    animGroup.add(mainBox);

    // 2. Recessed Control Panel cavity
    const recessW = L.width * 0.80;
    const recessH = L.height * 0.56;
    const recessD = 0.04 * S;
    const cavityGeo = makeRecessedPanel(recessW, recessH, L.depth * 0.5, 0.02 * S, recessD, 0.008 * S);
    const cavity = makeMesh('alarm_cavity', cavityGeo, matTrim);
    cavity.position.set(0, housingY - 0.04 * S, -L.depth * 0.5 + recessD * 0.5);
    animGroup.add(cavity);

    // 3. Top Canvas Decal "FIRE ALARM"
    const matTopDecal = makeCanvasDecal('mat_alarm_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.base;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FIRE', w * 0.5, h * 0.42, w - 30);
        ctx2d.fillText('ALARM', w * 0.5, h * 0.84, w - 30);
    }, { width: 512, height: 160 });
    mountSurfaceDecal('alarm_front_label', mainBox, matTopDecal, [L.width * 0.72, 0.12 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 4. Kinetic Pull Handle Assembly (Hinged Trigger Mechanism)
    const hingeY = housingY - 0.06 * S;
    const hingeZ = -0.01 * S;
    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'trigger_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 45] }
    }));

    // Safe zeroed pivot setup using offset group
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', [-pullAngleDeg, 0, 0]);

    // Construct the T-shaped pull down handle
    const gripW = recessW * 0.82;
    const gripH = 0.05 * S;
    const gripD = 0.04 * S;
    const gripGeo = makeRoundedBox(gripW, gripH, gripD, 0.01 * S, 2, roleProfile.smoothness);
    const grip = makeMesh('handle_grip', gripGeo, matBase);
    grip.position.set(0, 0.09 * S, 0.015 * S);
    handleOffset.add(grip);

    const stemGeo = makeRoundedBox(0.04 * S, 0.14 * S, 0.02 * S, 0.005 * S, 2, roleProfile.smoothness);
    const stem = makeMesh('handle_stem', stemGeo, matMetal);
    stem.position.set(0, 0.03 * S, 0.01 * S);
    handleOffset.add(stem);

    const handleGripDecal = makeCanvasDecal('mat_handle_text', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PULL DOWN', w * 0.5, h * 0.65, w - 20);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('handle_txt_decal', grip, handleGripDecal, [gripW * 0.85, gripH * 0.75], { face: '+z', surfaceOffset: 0.005 * S, parent: handleOffset });

    // 5. Break Glass Rod (Tertiary Hardware Detail inside Recess)
    const glassBarGeo = makeRoundedBox(recessW * 0.88, 0.016 * S, 0.016 * S, 0.004 * S, 2, roleProfile.smoothness);
    const glassBar = makeMesh('glass_rod', glassBarGeo, matTrim);
    glassBar.position.set(0, housingY - 0.08 * S, -recessD * 0.5);
    animGroup.add(glassBar);
    glassBarGeo.dispose();

    // 6. Optional Protective Hinged Glass Shield
    if (hasGlassShield) {
        const shieldGeo = makeRoundedBox(recessW * 0.94, recessH * 0.94, 0.012 * S, 0.005 * S, 2, roleProfile.smoothness);
        const shield = makeMesh('alarm_glass_shield', shieldGeo, matGlass);
        shield.position.set(0, housingY - 0.04 * S, 0.005 * S);
        animGroup.add(shield);
    }

    // 7. Active Status Indicator Glow Ring & LED on Top Crown
    const ledDomeGeo = new THREE.SphereGeometry(0.016 * S, 12, 10);
    const ledDome = makeMesh('alarm_status_led', ledDomeGeo, matGlow);
    ledDome.position.set(0, L.height - 0.005 * S, -L.depth * 0.5);
    animGroup.add(ledDome);

    const ledRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 16);
    const ledRing = makeMesh('alarm_status_bezel', ledRingGeo, matMetal);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.height, -L.depth * 0.5);
    animGroup.add(ledRing);

    // Socket for visual effects (e.g. flashing warning or glowing light beams)
    addSocket('alarm_vfx_anchor', animGroup, [0, L.height + 0.02 * S, -L.depth * 0.5], [0, 0, 0], { accepts: ['vfx_light_glow'] });

    // Register a standard box collider mapping the wall attachment base
    addAutoCollider(animGroup, { name: 'col_alarm_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'wall-back', rigMetrics: {}
    });
}