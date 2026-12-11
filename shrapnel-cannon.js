// Asset: shrapnel_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi heavy shrapnel flak cannon with recoiling flared barrel, rotary 6-shell drum, thermal core, and optional flak shields.
export const meta = {
    id: 'shrapnel_cannon',
    name: 'Shrapnel Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'cannon', 'shrapnel', 'flak', 'heavy_launcher', 'scifi', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.06 },
        drumScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasFlakShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Flak Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, drumScale: 1.0, hasFlakShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breacher Stubby', values: { rarity: 'rare', accentColor: '', barrelLength: 0.36, drumScale: 0.85, hasFlakShield: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Devastator', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.62, drumScale: 1.2, hasFlakShield: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Plasma Shrapnel', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.50, drumScale: 1.05, hasFlakShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Drum Gun', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.42, drumScale: 1.15, hasFlakShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shrapnel_cluster_shell', 'heavy_trooper_chibi', 'tactical_ammo_crate', 'muzzle_flak_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const drumScale = clamp(options.drumScale, 0.85, 1.2, 1.0);
    const hasFlakShield = options.hasFlakShield !== undefined ? Boolean(options.hasFlakShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, drumScale, hasFlakShield, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { hull: '#4B5B6E', steel: '#B8C4D0', iron: '#353C46', brass: '#A9B2BC', grip: '#32363E', shell: '#C94B3B', glow: '#2F81F7' },
        epic: { hull: '#5A4870', steel: '#C2CCE0', iron: '#2A2D38', brass: '#C49A5A', grip: '#2D2736', shell: '#E06C3A', glow: '#A371F7' },
        legendary: { hull: '#C95A2B', steel: '#C8D2DC', iron: '#343A42', brass: '#D4A24C', grip: '#3B2F2A', shell: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.025 * S,
        recW: 0.145 * S,
        recH: 0.155 * S,
        recLen: 0.32 * S,
        recY: 0.135 * S,
        recZ: 0.095 * S,
        barrelY: 0.155 * S,
        barrelStartZ: 0.235 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.044 * S,
        rMuzzle: 0.072 * S,
        recoilStroke: 0.068 * S,
        drumY: 0.008 * S,
        drumZ: 0.175 * S,
        rDrum: 0.092 * S * drumScale,
        drumLen: 0.155 * S,
        foregripY: 0.015 * S,
        foregripZ: 0.355 * S,
        railTopY: 0.238 * S,
        coreY: 0.195 * S,
        coreZ: -0.025 * S,
        rGauge: 0.028 * S,
        hasFlakShield: hasFlakShield ? 1 : 0
    });

    const matHull = makeMat('mat_sc_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_sc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_sc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_sc_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_sc_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matShell = makeMat('mat_sc_shell', 'cloth_accent', {
        color: pal.shell, roughness: 0.42, metalness: 0.12
    });
    const matCore = makeMat('mat_sc_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_sc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.38, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sc_hull) matByName.mat_sc_hull.color.set(p.hull);
        if (matByName.mat_sc_steel) matByName.mat_sc_steel.color.set(p.steel);
        if (matByName.mat_sc_brass) matByName.mat_sc_brass.color.set(p.brass);
        if (matByName.mat_sc_shell) matByName.mat_sc_shell.color.set(p.shell);
        if (matByName.mat_sc_core) {
            matByName.mat_sc_core.color.set(g);
            setDayEmissive(matByName.mat_sc_core, g, 0.35);
            setNightEmissive(matByName.mat_sc_core, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripGeo = makeLatheProfile([
        [0, -0.088 * S],
        [L.rGrip * 1.18, -0.086 * S],
        [L.rGrip * 1.12, -0.068 * S],
        [L.rGrip * 0.94, -0.020 * S],
        [L.rGrip * 1.04, 0.025 * S],
        [L.rGrip * 0.98, 0.075 * S],
        [L.rGrip * 1.15, 0.095 * S],
        [0, 0.098 * S]
    ], lodSeg(14, 10), [0.92, 1.0, 1.28]);
    const gripMesh = markNamedPart(makeMesh('pistol_grip', gripGeo, matGrip));
    gripMesh.rotation.x = 0.24;
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -0.062 * S, 0.062 * S, {
        turns: 3.5, samples: 40, thickness: 0.005 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('pistol_grip_wrap', gripWrapGeo, matBrass);
    gripWrap.scale.set(0.94, 1.0, 1.24);
    gripWrap.rotation.x = 0.24;
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.074 * S, 0.008 * S, 2, 2.5));
    const pommelCap = makeMesh('grip_pommel_cap', pommelCapGeo, matBrass);
    pommelCap.position.set(0, -0.088 * S, -0.022 * S);
    pommelCap.rotation.x = 0.24;
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.01 * S, 0.065 * S], [0.092 * S, 0.065 * S], [0.096 * S, 0.012 * S],
        [0.072 * S, -0.014 * S], [0.01 * S, -0.014 * S], [0.01 * S, 0.004 * S],
        [0.062 * S, 0.004 * S], [0.076 * S, 0.020 * S], [0.074 * S, 0.050 * S], [0.01 * S, 0.050 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const tGuard = makeMesh('trigger_guard', tGuardGeo, matIron);
    tGuard.position.set(0, 0.012 * S, 0.012 * S);
    animGroup.add(tGuard);
    tGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    const triggerMesh = makeMesh('weapon_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.042 * S, 0.052 * S);
    triggerMesh.rotation.x = -0.32;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Heavy Rear Buttstock (z < 0)
    const stockBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.275 * S, 0.028 * S], [-0.045 * S, 0.072 * S], [-0.045 * S, 0.168 * S],
        [-0.275 * S, 0.162 * S]
    ], 0.074 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.13);
    const stockBeam = markNamedPart(makeMesh('rear_buttstock', stockBeamGeo, matHull));
    stockBeam.position.set(0, 0, 0);
    animGroup.add(stockBeam);
    stockBeamGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.158 * S, 0.042 * S, 0.012 * S, 2, 2.5));
    const buttpad = markNamedPart(makeMesh('stock_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, 0.095 * S, -0.285 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.036 * S, 0.145 * S, 0.012 * S, 2, 2.5));
    const cheekRest = makeMesh('stock_cheek_rest', cheekRestGeo, matGrip);
    cheekRest.position.set(0, 0.172 * S, -0.172 * S);
    animGroup.add(cheekRest);
    cheekRestGeo.dispose();

    const slingRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 10);
    const slingRing = makeMesh('stock_sling_ring', slingRingGeo, matSteel);
    slingRing.position.set(0, 0.026 * S, -0.245 * S);
    slingRing.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRing);
    slingRingGeo.dispose();

    // 3. Main Armored Receiver & Recessed Side Flanks
    const recCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.018 * S, 2, 2.5), 0.12);
    const recCore = markNamedPart(makeMesh('receiver_core', recCoreGeo, matIron));
    recCore.position.set(0, L.recY, L.recZ);
    animGroup.add(recCore);
    recCoreGeo.dispose();

    const upperShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.08, 0.068 * S, L.recLen * 0.88, 0.014 * S, 2, 2.45), 0.14);
    const upperShroud = markNamedPart(makeMesh('receiver_upper_shroud', upperShroudGeo, matHull));
    upperShroud.position.set(0, L.recY + 0.056 * S, L.recZ + 0.018 * S);
    animGroup.add(upperShroud);
    upperShroudGeo.dispose();

    const sidePlateW = 0.024 * S;
    const sidePlateH = 0.092 * S;
    const sidePlateL = 0.225 * S;
    const sidePanelGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(sidePlateW, sidePlateH, sidePlateL, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+x' }), 0.12);
    const sidePanelL = markNamedPart(makeMesh('receiver_plate_l', sidePanelGeoL, matHull));
    sidePanelL.position.set(L.recW * 0.5 + sidePlateW * 0.35, L.recY - 0.006 * S, L.recZ + 0.012 * S);
    animGroup.add(sidePanelL);
    sidePanelGeoL.dispose();

    const sidePanelGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(sidePlateW, sidePlateH, sidePlateL, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-x' }), 0.12);
    const sidePanelR = markNamedPart(makeMesh('receiver_plate_r', sidePanelGeoR, matHull));
    sidePanelR.position.set(-(L.recW * 0.5 + sidePlateW * 0.35), L.recY - 0.006 * S, L.recZ + 0.012 * S);
    animGroup.add(sidePanelR);
    sidePanelGeoR.dispose();

    const decalStencilMat = makeCanvasDecal('mat_sc_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2229';
        ctx2d.fillRect(10, 14, w - 20, h - 28);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            const x0 = 28 + i * 32;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 26);
            ctx2d.lineTo(x0 + 18, 26);
            ctx2d.lineTo(x0 + 32, 26);
            ctx2d.lineTo(x0 + 14, h - 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FLAK-08', w - 26, h * 0.52, w * 0.48);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.20 });

    mountSurfaceDecal('receiver_stencil_l', sidePanelL, decalStencilMat, [0.165 * S, 0.058 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('receiver_stencil_r', sidePanelR, decalStencilMat, [0.165 * S, 0.058 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Left-Flank Pressure Gauge (Hero Asymmetry)
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.014 * S],
        [L.rGauge * 0.96, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(16, 12));
    const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.rotation.z = -Math.PI * 0.5;
    gaugeBezel.position.set(L.recW * 0.5 + 0.002 * S, L.recY + 0.048 * S, L.recZ - 0.088 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugeDialMat = makeCanvasDecal('mat_sc_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.35, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#2E333B';
        ctx2d.lineWidth = 6;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.62, cy - r * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2E333B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.10 });
    const gaugeDialDiam = L.rGauge * 1.82;
    mountSurfaceDecal('pressure_gauge_dial', gaugeBezel, gaugeDialMat, [gaugeDialDiam, gaugeDialDiam], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeGlassGeo = new THREE.SphereGeometry(L.rGauge * 0.88, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const gaugeGlass = makeMesh('pressure_gauge_glass', gaugeGlassGeo, matGlass, false);
    gaugeGlass.rotation.z = -Math.PI * 0.5;
    gaugeGlass.position.set(L.recW * 0.5 + 0.022 * S, L.recY + 0.048 * S, L.recZ - 0.088 * S);
    animGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    // Top Optic Rail & Rear Iron Sight
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.205 * S, 0.005 * S, 2, 2.4));
    const topRail = markNamedPart(makeMesh('top_optic_rail', railGeo, matSteel));
    topRail.position.set(0, L.railTopY - 0.011 * S, L.recZ + 0.025 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
        const lug = makeMesh(`rail_lug_${i + 1}`, lugGeo, matIron);
        lug.position.set(0, L.railTopY + 0.001 * S, L.recZ - 0.042 * S + i * 0.046 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const sightBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0], [0.032 * S, 0], [0.026 * S, 0.036 * S], [0.012 * S, 0.036 * S],
        [0.010 * S, 0.016 * S], [-0.010 * S, 0.016 * S], [-0.012 * S, 0.036 * S], [-0.026 * S, 0.036 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const rearSight = makeMesh('rear_iron_sight', sightBaseGeo, matIron);
    rearSight.position.set(0, L.railTopY - 0.002 * S, L.recZ - 0.064 * S);
    animGroup.add(rearSight);
    sightBaseGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const pip = makeMesh(`rear_sight_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matCore, false);
        pip.position.set(sx * 0.018 * S, L.railTopY + 0.024 * S, L.recZ - 0.075 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // 4. Thermal Pressure Energy Core (core_pivot)
    const coreHousingGeo = makeLatheProfile([
        [0, -0.052 * S], [0.046 * S, -0.050 * S], [0.048 * S, -0.030 * S],
        [0.032 * S, -0.024 * S], [0.032 * S, 0.024 * S], [0.048 * S, 0.030 * S],
        [0.046 * S, 0.050 * S], [0, 0.052 * S]
    ], lodSeg(14, 10));
    const coreHousing = markNamedPart(makeMesh('thermal_core_housing', coreHousingGeo, matBrass));
    coreHousing.rotation.x = Math.PI * 0.5;
    coreHousing.position.set(0, L.coreY, L.coreZ);
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    coreCrystalGeo.scale(0.88, 0.88, 1.18);
    corePivot.add(makeMesh('thermal_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.16;
        const rx = Math.cos(ang) * 0.042 * S;
        const ry = Math.sin(ang) * 0.042 * S;
        makeStrutBetween(
            `core_cage_bar_${i + 1}`,
            [rx, L.coreY + ry, L.coreZ - 0.042 * S],
            [rx, L.coreY + ry, L.coreZ + 0.042 * S],
            0.0055 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 5. Underslung Rotary 6-Shell Shrapnel Drum Magazine (drum_pivot)
    const feedChuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.085 * S, 0.125 * S, 0.012 * S, 2, 2.4));
    const feedChute = markNamedPart(makeMesh('drum_feed_chute', feedChuteGeo, matIron));
    feedChute.position.set(0, L.drumY + L.rDrum * 0.72, L.drumZ);
    animGroup.add(feedChute);
    feedChuteGeo.dispose();

    const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumY, L.drumZ], {
        role: 'rotary_drum', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));

    const drumHubGeo = makeLatheProfile([
        [0, -L.drumLen * 0.52], [L.rDrum * 0.56, -L.drumLen * 0.52],
        [L.rDrum * 0.62, -L.drumLen * 0.44], [L.rDrum * 0.48, -L.drumLen * 0.36],
        [L.rDrum * 0.48, L.drumLen * 0.36], [L.rDrum * 0.62, L.drumLen * 0.44],
        [L.rDrum * 0.56, L.drumLen * 0.52], [0, L.drumLen * 0.52]
    ], lodSeg(16, 12));
    const drumHub = markNamedPart(makeMesh('shrapnel_drum_hub', drumHubGeo, matIron));
    drumHub.rotation.x = Math.PI * 0.5;
    drumPivot.add(drumHub);
    drumHubGeo.dispose();

    const rShell = L.rDrum * 0.31;
    const shellOrbitR = L.rDrum * 0.64;
    const shellBodyGeo = makeLatheProfile([
        [0, -L.drumLen * 0.46], [rShell * 1.06, -L.drumLen * 0.46],
        [rShell * 1.06, -L.drumLen * 0.36], [rShell * 0.96, -L.drumLen * 0.34],
        [rShell * 0.96, L.drumLen * 0.24], [rShell * 0.78, L.drumLen * 0.42],
        [0, L.drumLen * 0.46]
    ], lodSeg(12, 8));
    const shellCapGeo = makeLatheProfile([
        [0, -L.drumLen * 0.48], [rShell * 0.92, -L.drumLen * 0.48],
        [rShell * 0.92, -L.drumLen * 0.38], [0, -L.drumLen * 0.38]
    ], lodSeg(10, 8));

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const sx = Math.cos(ang) * shellOrbitR;
        const sy = Math.sin(ang) * shellOrbitR;
        const shell = makeMesh(`shrapnel_shell_${i + 1}`, shellBodyGeo, matShell);
        shell.rotation.x = Math.PI * 0.5;
        shell.position.set(sx, sy, 0);
        drumPivot.add(shell);

        const primer = makeMesh(`shrapnel_primer_${i + 1}`, shellCapGeo, matBrass);
        primer.rotation.x = Math.PI * 0.5;
        primer.position.set(sx, sy, 0);
        drumPivot.add(primer);
    }
    shellBodyGeo.dispose();
    shellCapGeo.dispose();

    const drumRingGeo = new THREE.TorusGeometry(L.rDrum * 0.94, 0.011 * S, 8, lodSeg(18, 12));
    for (const sz of [-1, 1]) {
        const band = makeMesh(`drum_clamp_ring_${sz > 0 ? 'f' : 'r'}`, drumRingGeo, matBrass);
        band.position.set(0, 0, sz * L.drumLen * 0.28);
        drumPivot.add(band);
    }
    drumRingGeo.dispose();

    // 6. Forward Underbarrel Rail & Tactical Foregrip (grip_offhand)
    const handguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.195 * S, 0.012 * S, 2, 2.45));
    const handguard = markNamedPart(makeMesh('lower_handguard', handguardGeo, matIron));
    handguard.position.set(0, 0.086 * S, 0.315 * S);
    animGroup.add(handguard);
    handguardGeo.dispose();

    const foregripGeo = makeLatheProfile([
        [0, -0.068 * S], [0.026 * S, -0.066 * S], [0.022 * S, -0.025 * S],
        [0.025 * S, 0.025 * S], [0.030 * S, 0.064 * S], [0, 0.066 * S]
    ], lodSeg(12, 8));
    const foregrip = markNamedPart(makeMesh('forward_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY, L.foregripZ);
    foregrip.rotation.x = -0.14;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const foreCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.028 * S, 0.072 * S, 0.008 * S, 2, 2.4));
    const foreCollar = makeMesh('foregrip_collar', foreCollarGeo, matBrass);
    foreCollar.position.set(0, L.foregripY + 0.058 * S, L.foregripZ - 0.006 * S);
    animGroup.add(foreCollar);
    foreCollarGeo.dispose();

    // 7. Recoiling Heavy Shrapnel Barrel & Flared Blunderbuss Muzzle Brake (recoil_slide_pivot)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const barrelCoreGeo = makeLatheProfile([
        [0, -0.075 * S],
        [L.rBarrel * 1.18, -0.075 * S],
        [L.rBarrel * 1.18, 0.08 * S],
        [L.rBarrel * 1.0, 0.095 * S],
        [L.rBarrel * 0.96, L.barrelLen * 0.72],
        [L.rMuzzle * 0.88, L.barrelLen * 0.82],
        [L.rMuzzle, L.barrelLen * 0.96],
        [L.rMuzzle * 0.92, L.barrelLen],
        [L.rMuzzle * 0.68, L.barrelLen],
        [L.rBarrel * 0.62, L.barrelLen * 0.78],
        [0, L.barrelLen * 0.76]
    ], lodSeg(18, 12));
    const barrelCore = markNamedPart(makeMesh('shrapnel_barrel_core', barrelCoreGeo, matSteel));
    barrelCore.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelCore);
    barrelCoreGeo.dispose();

    const borePlugGeo = makeLatheProfile([
        [0, L.barrelLen * 0.74], [L.rBarrel * 0.64, L.barrelLen * 0.74],
        [L.rBarrel * 0.64, L.barrelLen * 0.80], [0, L.barrelLen * 0.80]
    ], lodSeg(14, 10));
    const borePlug = makeMesh('shrapnel_bore_throat', borePlugGeo, matIron);
    borePlug.rotation.x = Math.PI * 0.5;
    recoilPivot.add(borePlug);
    borePlugGeo.dispose();

    const finRingGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rBarrel * 1.32, -0.014 * S],
        [L.rBarrel * 1.38, 0], [L.rBarrel * 1.32, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(16, 10));
    for (let i = 0; i < 3; i++) {
        const ring = makeMesh(`barrel_cooling_ring_${i + 1}`, finRingGeo, i === 1 ? matBrass : matIron);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, 0, (0.12 + i * 0.18) * L.barrelLen);
        recoilPivot.add(ring);
    }
    finRingGeo.dispose();

    const muzzleCollarGeo = makeLatheProfile([
        [0, L.barrelLen * 0.76], [L.rMuzzle * 0.96, L.barrelLen * 0.76],
        [L.rMuzzle * 1.08, L.barrelLen * 0.88], [L.rMuzzle * 1.04, L.barrelLen * 0.97],
        [0, L.barrelLen * 0.97]
    ], lodSeg(18, 12));
    const muzzleCollar = markNamedPart(makeMesh('muzzle_flak_collar', muzzleCollarGeo, matBrass));
    muzzleCollar.rotation.x = Math.PI * 0.5;
    recoilPivot.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    const compFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.095 * S, 0], [0.115 * S, 0.024 * S], [0.015 * S, 0.022 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const finHolder = new THREE.Group();
        finHolder.rotation.z = ang;
        const fin = makeMesh(`muzzle_comp_fin_${i + 1}`, compFinGeo, matIron);
        fin.position.set(0, L.rMuzzle * 0.84, L.barrelLen - 0.118 * S);
        finHolder.add(fin);
        recoilPivot.add(finHolder);
    }
    compFinGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `recoil_damper_rod_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.044 * S, -0.048 * S, -0.045 * S],
            [sx * 0.044 * S, -0.048 * S, L.barrelLen * 0.62],
            0.011 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: recoilPivot }
        );
    }

    // 8. Optional Structure Knob: Twin Armored Flak Deflector Shields & Heat Guard Arch
    if (hasFlakShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.14 * S, 0.055 * S], [0.34 * S, 0.068 * S], [0.365 * S, 0.185 * S],
            [0.24 * S, 0.215 * S], [0.125 * S, 0.165 * S]
        ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);

        const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const shield = markNamedPart(makeMesh(`flak_shield_${tag}`, shieldGeo, matHull));
            shield.position.set(sx * (L.recW * 0.5 + 0.036 * S), 0, 0);
            shield.rotation.y = sx * 0.12;
            animGroup.add(shield);

            makeStrutBetween(
                `flak_shield_strut_${tag}`,
                [sx * L.recW * 0.42, L.recY, 0.22 * S],
                [sx * (L.recW * 0.5 + 0.036 * S), L.recY + 0.008 * S, 0.23 * S],
                0.014 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );

            for (const rz of [0.18 * S, 0.30 * S]) {
                const riv = makeMesh(`flak_shield_rivet_${tag}_${rz > 0.24 * S ? 'f' : 'r'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.recW * 0.5 + 0.048 * S), 0.135 * S, rz);
                animGroup.add(riv);
            }
        }
        shieldGeo.dispose();
        rivetGeo.dispose();

        const archGeo = makeTaperedTube([
            [0, L.railTopY - 0.008 * S, 0.205 * S],
            [0, L.railTopY + 0.044 * S, 0.245 * S],
            [0, L.railTopY + 0.046 * S, 0.345 * S],
            [0, L.barrelY + L.rBarrel * 0.82, 0.385 * S]
        ], [0.013 * S, 0.015 * S, 0.015 * S, 0.012 * S], 14, 8, { profile: 'rect', aspect: 1.45 });
        const heatArch = markNamedPart(makeMesh('heat_guard_arch', archGeo, matIron));
        animGroup.add(heatArch);
        archGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.006 * S, L.recZ + 0.025 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('muzzle_fx', recoilPivot, [0, 0, L.barrelLen + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_shrapnel_cannon_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(drumPivot, { name: 'col_shrapnel_drum', type: 'sphere', parentNode: drumPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}