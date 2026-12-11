// Asset: nonstick_frying_pan | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial nonstick skillet with induction base, thermo-spot indicator, ergonomic riveted handle, optional helper loop & tempered glass lid.

export const meta = {
    id: 'nonstick_frying_pan',
    name: 'Nonstick Frying Pan',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'kitchenware'],
    sceneTags: ['kitchen', 'cookware', 'frying_pan', 'skillet', 'nonstick', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_chef', options: ['obsidian_chef', 'copper_artisan', 'sage_ceramic', 'crimson_enamel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panDepth: { type: 'number', group: 'proportion', default: 0.13, min: 0.09, max: 0.18, step: 0.01 },
        hasGlassLid: { type: 'boolean', group: 'structure', default: true },
        hasHelperHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Chef Skillet', values: { colorway: 'obsidian_chef', accentColor: '', panDepth: 0.13, hasGlassLid: true, hasHelperHandle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Omelette Pan', values: { colorway: 'sage_ceramic', accentColor: '', panDepth: 0.09, hasGlassLid: false, hasHelperHandle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Copper Sauteuse', values: { colorway: 'copper_artisan', accentColor: '', panDepth: 0.18, hasGlassLid: true, hasHelperHandle: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Active Induction Glow', values: { colorway: 'obsidian_chef', accentColor: '#FF5A2C', panDepth: 0.14, hasGlassLid: true, hasHelperHandle: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Crimson Bistro Pan', values: { colorway: 'crimson_enamel', accentColor: '#FF9E2C', panDepth: 0.11, hasGlassLid: false, hasHelperHandle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cast_iron_dutch_oven', 'silicone_spatula_set', 'induction_countertop_burner', 'ceramic_saucepan_pot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_chef', 'copper_artisan', 'sage_ceramic', 'crimson_enamel'], 'obsidian_chef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panDepth = clamp(options.panDepth, 0.09, 0.18, 0.13);
    const hasGlassLid = options.hasGlassLid !== undefined ? Boolean(options.hasGlassLid) : true;
    const hasHelperHandle = options.hasHelperHandle !== undefined ? Boolean(options.hasHelperHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panDepth, hasGlassLid, hasHelperHandle, nightMode, scale: S });

    const PALETTES = {
        obsidian_chef: { exterior: '#2E343E', nonstick: '#242830', steel: '#C2CCD6', handle: '#1F2329', glow: '#E63946' },
        copper_artisan: { exterior: '#B86A42', nonstick: '#282C34', steel: '#D2D8DE', handle: '#3A281E', glow: '#FF8C32' },
        sage_ceramic: { exterior: '#6E8B7A', nonstick: '#D8D4C8', steel: '#C8D0D8', handle: '#4E3B2C', glow: '#FF7043' },
        crimson_enamel: { exterior: '#B4323B', nonstick: '#262A32', steel: '#C6D0DA', handle: '#22262C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_chef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const panH = panDepth * S;
    const baseH = 0.014 * S;
    const wallT = 0.014 * S;
    const rBase = 0.215 * S;
    const rBot = 0.228 * S;
    const rRim = 0.295 * S;
    const innerFloorY = baseH + 0.018 * S;
    const rThermo = 0.068 * S;
    const handleMountY = baseH + (panH - baseH) * 0.62;
    const handleAttachR = rBot + (rRim - rBot) * 0.68;
    const handleLen = 0.42 * S;
    const handleRise = 0.115 * S;
    const lidH = 0.095 * S;

    const L = strictLayout({
        S, panH, baseH, wallT, rBase, rBot, rRim, innerFloorY, rThermo,
        handleMountY, handleAttachR, handleLen, handleRise, lidH
    });

    const matExterior = makeMat('mat_pan_exterior', 'primary_surface', {
        color: pal.exterior, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.84, hdrClearcoat: 0.55
    });
    const matNonstick = makeMat('mat_pan_nonstick', 'primary_surface', {
        color: pal.nonstick, roughness: 0.44, metalness: 0.08, clearcoat: 0.22, microKind: 'stone', normalScale: 0.35
    });
    const matSteel = makeMat('mat_pan_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHandle = makeMat('mat_pan_handle', 'secondary_trim', {
        color: pal.handle, roughness: 0.84, metalness: 0.02, microKind: 'rubber', normalScale: 0.45
    });
    const matGlass = makeMat('mat_pan_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matThermo = makeMat('mat_pan_thermo', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matThermoDecal = makeCanvasDecal('mat_pan_thermo_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#8C1D24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF2E6';
        ctx2d.lineWidth = 8;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.56, cy + Math.sin(ang) * r * 0.56);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('THERMO', cx, cy - 18, w * 0.52);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillStyle = '#FFD166';
        ctx2d.fillText('180°C', cx, cy + 28, w * 0.42);
    }, {
        size: 512, clipCircle: true, roughness: 0.34, metalness: 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matBottomDecal = makeCanvasDecal('mat_pan_bottom_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#AEB8C2';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#4B5563';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252B33';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('INDUCTION', cx, cy - 26, w * 0.50);
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('PTFE-FREE · 28CM', cx, cy + 26, w * 0.50);
    }, { size: 512, clipCircle: true, roughness: 0.32, metalness: 0.48 });

    const matBadgeDecal = makeCanvasDecal('mat_pan_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4DCE4';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHEF PRO', w * 0.5, h * 0.5, w * 0.78);
    }, { width: 512, height: 160, roughness: 0.26, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_chef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pan_exterior) matByName.mat_pan_exterior.color.set(p.exterior);
        if (matByName.mat_pan_nonstick) matByName.mat_pan_nonstick.color.set(p.nonstick);
        if (matByName.mat_pan_steel) matByName.mat_pan_steel.color.set(p.steel);
        if (matByName.mat_pan_handle) matByName.mat_pan_handle.color.set(p.handle);
        if (matByName.mat_pan_thermo) {
            matByName.mat_pan_thermo.color.set(g);
            setDayEmissive(matByName.mat_pan_thermo, g, 0.25);
            setNightEmissive(matByName.mat_pan_thermo, g, 1.45);
        }
        if (matByName.mat_pan_thermo_decal) {
            setDayEmissive(matByName.mat_pan_thermo_decal, g, 0.18);
            setNightEmissive(matByName.mat_pan_thermo_decal, g, 0.85);
        }
    });

    const radSeg = lodSeg(44, 24);

    // 1. Machined stainless induction base & concentric diffuser rings
    const baseGeo = makeLatheProfile([
        [0, 0],
        [L.rBase - 0.008 * S, 0],
        [L.rBase, 0.005 * S],
        [L.rBase, L.baseH],
        [0, L.baseH]
    ], radSeg);
    const inductionBase = markNamedPart(makeMesh('pan_induction_base', baseGeo, matSteel));
    animGroup.add(inductionBase);

    const indRingOuterGeo = new THREE.TorusGeometry(L.rBase * 0.82, 0.0038 * S, 8, radSeg);
    const indRingOuter = makeMesh('pan_induction_ring_outer', indRingOuterGeo, matExterior);
    indRingOuter.rotation.x = Math.PI * 0.5;
    indRingOuter.position.y = 0.0032 * S;
    const indRingInnerGeo = new THREE.TorusGeometry(L.rBase * 0.54, 0.0034 * S, 8, radSeg);
    const indRingInner = makeMesh('pan_induction_ring_inner', indRingInnerGeo, matExterior);
    indRingInner.rotation.x = Math.PI * 0.5;
    indRingInner.position.y = 0.0032 * S;
    animGroup.add(indRingOuter, indRingInner);
    indRingOuterGeo.dispose();
    indRingInnerGeo.dispose();

    mountSurfaceDecal('pan_bottom_decal', inductionBase, matBottomDecal, [L.rBase * 1.45, L.rBase * 1.45], {
        face: '-y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 2. Outer anodized pan body (watertight shell)
    const outerBodyGeo = makeLatheProfile([
        [0, L.baseH - 0.004 * S],
        [L.rBase * 0.98, L.baseH - 0.004 * S],
        [L.rBot, L.baseH + 0.006 * S],
        [L.rBot + 0.022 * S, L.baseH + 0.024 * S],
        [L.rBot + (L.rRim - L.rBot) * 0.55, L.baseH + (L.panH - L.baseH) * 0.52],
        [L.rRim, L.panH - 0.009 * S],
        [L.rRim - L.wallT, L.panH - 0.009 * S],
        [L.rBot + (L.rRim - L.rBot) * 0.45 - L.wallT, L.baseH + (L.panH - L.baseH) * 0.46],
        [L.rBot - L.wallT, L.innerFloorY - 0.009 * S],
        [0, L.innerFloorY - 0.009 * S]
    ], radSeg);
    const panOuterBody = markNamedPart(makeMesh('pan_body_outer', outerBodyGeo, matExterior));
    animGroup.add(panOuterBody);

    // Decorative brushed-steel accent groove band around exterior mid-wall
    const bandY = L.baseH + (L.panH - L.baseH) * 0.28;
    const rBand = L.rBot + (L.rRim - L.rBot) * 0.30;
    const bandGeo = makeLatheProfile([
        [rBand - 0.004 * S, bandY - 0.005 * S],
        [rBand + 0.003 * S, bandY - 0.004 * S],
        [rBand + 0.004 * S, bandY + 0.004 * S],
        [rBand - 0.003 * S, bandY + 0.005 * S]
    ], radSeg);
    const trimBand = makeMesh('pan_body_trim_band', bandGeo, matSteel);
    animGroup.add(trimBand);

    // 3. Rolled brushed-steel pouring rim lip
    const rimGeo = makeLatheProfile([
        [L.rRim - L.wallT * 0.95, L.panH - 0.011 * S],
        [L.rRim + 0.003 * S, L.panH - 0.010 * S],
        [L.rRim + 0.007 * S, L.panH - 0.003 * S],
        [L.rRim + 0.002 * S, L.panH + 0.004 * S],
        [L.rRim - L.wallT * 0.48, L.panH + 0.005 * S],
        [L.rRim - L.wallT * 1.05, L.panH - 0.002 * S],
        [L.rRim - L.wallT * 0.95, L.panH - 0.011 * S]
    ], radSeg);
    const panRim = markNamedPart(makeMesh('pan_rim_lip', rimGeo, matSteel));
    animGroup.add(panRim);

    // 4. Interior nonstick cooking liner (stepped cleanly above outer body inner floor)
    const innerGeo = makeLatheProfile([
        [0, L.innerFloorY - 0.003 * S],
        [L.rBot - L.wallT - 0.008 * S, L.innerFloorY - 0.003 * S],
        [L.rRim - L.wallT - 0.004 * S, L.panH - 0.005 * S],
        [L.rRim - L.wallT - 0.009 * S, L.panH - 0.002 * S],
        [L.rBot + (L.rRim - L.rBot) * 0.46 - L.wallT - 0.008 * S, L.baseH + (L.panH - L.baseH) * 0.48],
        [L.rBot - L.wallT - 0.014 * S, L.innerFloorY + 0.006 * S],
        [L.rBot - L.wallT - 0.030 * S, L.innerFloorY + 0.001 * S],
        [0, L.innerFloorY]
    ], radSeg);
    const panInterior = markNamedPart(makeMesh('pan_nonstick_interior', innerGeo, matNonstick));
    animGroup.add(panInterior);

    // 5. Center Thermo-Spot flat pad, decal & emissive heat-ready ring on core_pivot
    const thermoPadGeo = makeLatheProfile([
        [0, L.innerFloorY - 0.002 * S],
        [L.rThermo, L.innerFloorY - 0.002 * S],
        [L.rThermo, L.innerFloorY + 0.0025 * S],
        [0, L.innerFloorY + 0.0025 * S]
    ], lodSeg(28, 16));
    const thermoPad = markNamedPart(makeMesh('pan_thermo_pad', thermoPadGeo, matNonstick));
    animGroup.add(thermoPad);

    mountSurfaceDecal('pan_thermo_decal', thermoPad, matThermoDecal, [L.rThermo * 1.78, L.rThermo * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.innerFloorY + 0.0035 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const thermoRingGeo = new THREE.TorusGeometry(L.rThermo * 0.96, 0.0042 * S, 8, lodSeg(28, 16));
    const thermoRing = makeMesh('pan_thermo_ring', thermoRingGeo, matThermo, false);
    thermoRing.rotation.x = Math.PI * 0.5;
    corePivot.add(thermoRing);
    thermoRingGeo.dispose();

    // 6. Dual pouring spouts (+Z front, -Z rear)
    const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, roleProfile.smoothness, 0.86));
    for (const sz of [-1, 1]) {
        const spout = makeMesh(`pan_spout_${sz > 0 ? 'f' : 'b'}`, spoutGeo, matSteel);
        spout.position.set(0, L.panH - 0.002 * S, sz * (L.rRim + 0.004 * S));
        spout.rotation.x = sz * 0.18;
        animGroup.add(spout);
    }
    spoutGeo.dispose();

    // 7. Riveted stainless bolster & ergonomic handle (+X)
    const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 10, 8);
    rivetGeo.scale(0.55, 1.0, 1.0);
    for (const [idx, rz] of [-0.032 * S, 0.032 * S].entries()) {
        const innerRivet = makeMesh(`pan_rivet_inner_${idx + 1}`, rivetGeo, matSteel);
        innerRivet.position.set(L.handleAttachR - L.wallT - 0.006 * S, L.handleMountY, rz);
        animGroup.add(innerRivet);
    }

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.098 * S, 0.010 * S, 2, roleProfile.smoothness));
    const handleBolster = markNamedPart(makeMesh('pan_handle_bolster', bolsterGeo, matSteel));
    handleBolster.position.set(L.handleAttachR + 0.006 * S, L.handleMountY, 0);
    handleBolster.rotation.z = -0.22;
    animGroup.add(handleBolster);

    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.014 * S, 8);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, rz] of [-0.030 * S, 0.030 * S].entries()) {
        const bolt = makeMesh(`pan_handle_bolt_${idx + 1}`, boltGeo, matSteel);
        bolt.position.set(L.handleAttachR + 0.024 * S, L.handleMountY, rz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const tangStartX = L.handleAttachR + 0.006 * S;
    const tangEndX = L.handleAttachR + 0.115 * S;
    const tangEndY = L.handleMountY + 0.056 * S;
    const tangGeo = makeTaperedTube([
        [tangStartX, L.handleMountY, 0],
        [tangStartX + 0.042 * S, L.handleMountY + 0.016 * S, 0],
        [tangStartX + 0.082 * S, L.handleMountY + 0.040 * S, 0],
        [tangEndX + 0.014 * S, tangEndY + 0.005 * S, 0]
    ], [0.022 * S, 0.019 * S, 0.017 * S, 0.018 * S], {
        tubularSeg: 14, radialSeg: 12, profile: 'strap', aspect: 0.48, widthHint: [0, 0, 1]
    });
    const handleTang = markNamedPart(makeMesh('pan_handle_tang', tangGeo, matSteel));
    animGroup.add(handleTang);

    const collarGeo = makeRoundedBox(0.030 * S, 0.034 * S, 0.048 * S, 0.009 * S, 2, roleProfile.smoothness);
    const handleCollar = makeMesh('pan_handle_collar', collarGeo, matSteel);
    handleCollar.position.set(tangEndX + 0.006 * S, tangEndY + 0.002 * S, 0);
    handleCollar.rotation.z = 0.20;
    animGroup.add(handleCollar);

    const gripEndX = L.handleAttachR + L.handleLen;
    const gripEndY = L.handleMountY + L.handleRise;
    const gripGeo = makeTaperedTube([
        [tangEndX, tangEndY, 0],
        [tangEndX + 0.075 * S, tangEndY + 0.018 * S, 0],
        [tangEndX + 0.165 * S, tangEndY + 0.036 * S, 0],
        [tangEndX + 0.245 * S, tangEndY + 0.050 * S, 0],
        [gripEndX, gripEndY, 0]
    ], [0.021 * S, 0.025 * S, 0.027 * S, 0.024 * S, 0.019 * S], {
        tubularSeg: 20, radialSeg: 14, profile: 'strap', aspect: 0.64, widthHint: [0, 0, 1]
    });
    const handleGrip = markNamedPart(makeMesh('pan_handle_grip', gripGeo, matHandle));
    animGroup.add(handleGrip);

    // Underside ergonomic finger ribs
    const ribGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.034 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < 3; i++) {
        const t = 0.24 + i * 0.18;
        const rx = tangEndX + (gripEndX - tangEndX) * t;
        const ry = tangEndY + (gripEndY - tangEndY) * t - 0.016 * S;
        const rib = makeMesh(`pan_handle_rib_${i + 1}`, ribGeo, matExterior);
        rib.position.set(rx, ry, 0);
        rib.rotation.z = 0.19;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Recessed brand plaque on top spine of handle
    const badgeX = tangEndX + (gripEndX - tangEndX) * 0.42;
    const badgeY = tangEndY + (gripEndY - tangEndY) * 0.42 + 0.015 * S;
    const handleBadge = makeMesh('pan_handle_badge', makeRoundedBox(0.088 * S, 0.009 * S, 0.028 * S, 0.003 * S, 2, 2.5), matSteel);
    handleBadge.position.set(badgeX, badgeY, 0);
    handleBadge.rotation.z = 0.19;
    animGroup.add(handleBadge);

    mountSurfaceDecal('pan_handle_badge_decal', handleBadge, matBadgeDecal, [0.076 * S, 0.022 * S], {
        face: '+y', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    // Hanging loop eyelet at handle tip
    const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 20);
    const handleEyelet = markNamedPart(makeMesh('pan_handle_eyelet', eyeletGeo, matSteel));
    handleEyelet.position.set(gripEndX + 0.010 * S, gripEndY + 0.002 * S, 0);
    handleEyelet.rotation.x = Math.PI * 0.5;
    handleEyelet.rotation.y = -0.19;
    animGroup.add(handleEyelet);
    eyeletGeo.dispose();

    // 8. Optional Helper Loop Handle (-X side)
    if (hasHelperHandle) {
        for (const [idx, rz] of [-0.044 * S, 0.044 * S].entries()) {
            const hRivet = makeMesh(`pan_helper_rivet_${idx + 1}`, rivetGeo, matSteel);
            hRivet.position.set(-(L.handleAttachR - L.wallT - 0.006 * S), L.handleMountY, rz);
            animGroup.add(hRivet);
        }

        const helperBolster = markNamedPart(makeMesh(
            'pan_helper_bolster',
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.042 * S, 0.132 * S, 0.009 * S, 2, roleProfile.smoothness)),
            matSteel
        ));
        helperBolster.position.set(-(L.handleAttachR + 0.004 * S), L.handleMountY, 0);
        helperBolster.rotation.z = 0.22;
        animGroup.add(helperBolster);

        const hx0 = -(L.handleAttachR + 0.002 * S);
        const hxOut = -(L.handleAttachR + 0.088 * S);
        const hyOut = L.handleMountY + 0.020 * S;
        const helperLoopGeo = makeTaperedTube([
            [hx0, L.handleMountY, -0.052 * S],
            [hxOut + 0.014 * S, hyOut - 0.004 * S, -0.064 * S],
            [hxOut, hyOut, -0.034 * S],
            [hxOut - 0.004 * S, hyOut + 0.003 * S, 0],
            [hxOut, hyOut, 0.034 * S],
            [hxOut + 0.014 * S, hyOut - 0.004 * S, 0.064 * S],
            [hx0, L.handleMountY, 0.052 * S]
        ], 0.0095 * S, { tubularSeg: 24, radialSeg: 10, profile: 'round' });
        const helperLoop = markNamedPart(makeMesh('pan_helper_loop', helperLoopGeo, matSteel));
        animGroup.add(helperLoop);

        const helperSleeveGeo = makeTaperedTube([
            [hxOut - 0.001 * S, hyOut + 0.001 * S, -0.036 * S],
            [hxOut - 0.004 * S, hyOut + 0.003 * S, 0],
            [hxOut - 0.001 * S, hyOut + 0.001 * S, 0.036 * S]
        ], [0.0135 * S, 0.0155 * S, 0.0135 * S], { tubularSeg: 12, radialSeg: 10, profile: 'round' });
        const helperSleeve = makeMesh('pan_helper_sleeve', helperSleeveGeo, matHandle);
        animGroup.add(helperSleeve);
    }
    rivetGeo.dispose();

    // 9. Optional Domed Tempered Glass Lid on vertical prismatic lid_pivot
    if (hasGlassLid) {
        const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.panH, 0], {
            role: 'lid_lift', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.24 * S] }, defaultOpenRatio: 0
        }));

        const lidRimGeo = makeLatheProfile([
            [L.rRim - L.wallT * 0.72, -0.005 * S],
            [L.rRim + 0.005 * S, -0.004 * S],
            [L.rRim + 0.006 * S, 0.012 * S],
            [L.rRim - 0.010 * S, 0.015 * S],
            [L.rRim - L.wallT * 0.92, 0.006 * S],
            [L.rRim - L.wallT * 0.72, -0.005 * S]
        ], radSeg);
        const lidRim = markNamedPart(makeMesh('lid_rim_band', lidRimGeo, matSteel));
        lidPivot.add(lidRim);

        const rDome = L.rRim - 0.008 * S;
        const lidGlassGeo = makeLatheProfile([
            [0, L.lidH - 0.005 * S],
            [rDome * 0.35, L.lidH * 0.88 - 0.005 * S],
            [rDome * 0.70, L.lidH * 0.56 - 0.005 * S],
            [rDome, 0.006 * S],
            [rDome, 0.012 * S],
            [rDome * 0.70, L.lidH * 0.56],
            [rDome * 0.35, L.lidH * 0.88],
            [0, L.lidH]
        ], radSeg);
        const lidGlass = markNamedPart(makeMesh('lid_glass_dome', lidGlassGeo, matGlass, false));
        lidPivot.add(lidGlass);

        // Steam vent grommet embedded in front-right dome slope
        const ventRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 8, 16);
        const steamVent = makeMesh('lid_steam_vent', ventRingGeo, matSteel);
        steamVent.position.set(0.045 * S, L.lidH * 0.71, L.rRim * 0.46);
        steamVent.rotation.set(Math.PI * 0.5 + 0.36, 0, -0.14);
        lidPivot.add(steamVent);
        ventRingGeo.dispose();

        // Lid crown stainless mounting disc
        const lidBaseGeo = makeLatheProfile([
            [0, L.lidH - 0.008 * S],
            [0.056 * S, L.lidH - 0.008 * S],
            [0.054 * S, L.lidH + 0.006 * S],
            [0, L.lidH + 0.007 * S]
        ], lodSeg(24, 16));
        const lidKnobBase = makeMesh('lid_knob_base', lidBaseGeo, matSteel);
        lidPivot.add(lidKnobBase);

        // Arched lid bridge handle (wide along Z) + matte silicone top grip
        const lidArchGeo = makeTaperedTube([
            [-0.048 * S, L.lidH + 0.002 * S, 0],
            [-0.054 * S, L.lidH + 0.036 * S, 0],
            [-0.028 * S, L.lidH + 0.052 * S, 0],
            [0.028 * S, L.lidH + 0.052 * S, 0],
            [0.054 * S, L.lidH + 0.036 * S, 0],
            [0.048 * S, L.lidH + 0.002 * S, 0]
        ], 0.011 * S, { tubularSeg: 18, radialSeg: 10, profile: 'strap', aspect: 0.52, widthHint: [0, 0, 1] });
        const lidHandleArch = markNamedPart(makeMesh('lid_handle_arch', lidArchGeo, matSteel));
        lidPivot.add(lidHandleArch);

        const lidGrip = makeMesh('lid_handle_grip', makeRoundedBox(0.088 * S, 0.022 * S, 0.032 * S, 0.008 * S, 2, roleProfile.smoothness), matHandle);
        lidGrip.position.set(0, L.lidH + 0.052 * S, 0);
        lidPivot.add(lidGrip);

        const lidCapGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);
        for (const [idx, lx] of [-0.042 * S, 0.042 * S].entries()) {
            const cap = makeMesh(`lid_arch_rivet_${idx + 1}`, lidCapGeo, matSteel);
            cap.position.set(lx, L.lidH + 0.008 * S, 0);
            lidPivot.add(cap);
        }
        lidCapGeo.dispose();
    }

    // 10. Strongly-bound showcase & gameplay sockets
    const labelY = hasGlassLid ? L.panH + L.lidH + 0.12 * S : L.panH + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.006 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('grip', animGroup, [tangEndX + (gripEndX - tangEndX) * 0.52, tangEndY + (gripEndY - tangEndY) * 0.52, 0], [0, 0, -Math.PI * 0.5], { provides: 'tool' });

    // 11. Analytical physics colliders
    addAutoCollider([inductionBase, panOuterBody, panRim], { name: 'col_pan_bowl', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([handleBolster, handleTang, handleGrip, handleEyelet], { name: 'col_pan_handle', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}