// Asset: tesla_discharge_sphere | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Grounded high-voltage Tesla discharge sphere VFX with brass/iron emitter ring, copper induction coil,
// volumetric plasma core, branched 3D lightning arcs, and zero-flicker MASK electric shockwave ribbons.

export const meta = {
    id: 'tesla_discharge_sphere',
    name: 'Tesla Discharge Sphere',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'rotary_vfx', 'electric_hazard', 'night_beacon'],
    sceneTags: ['vfx', 'tesla', 'lightning', 'electric', 'plasma', 'sphere', 'discharge', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tesla_cyan', options: ['tesla_cyan', 'voltaic_violet', 'amber_overload'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        arcCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasOuterCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tesla Cyan Arc', values: { colorway: 'tesla_cyan', accentColor: '', radius: 1.0, arcCount: 6, hasOuterCage: true, nightMode: false } },
        compact_min: { label: 'Compact Overload Core', values: { colorway: 'amber_overload', accentColor: '', radius: 0.75, arcCount: 4, hasOuterCage: false, nightMode: false } },
        grand_max: { label: 'Grand Voltaic Storm', values: { colorway: 'voltaic_violet', accentColor: '', radius: 1.35, arcCount: 8, hasOuterCage: true, nightMode: false } },
        night_or_state: { label: 'Night High-Voltage Surge', values: { colorway: 'tesla_cyan', accentColor: '#00E5FF', radius: 1.05, arcCount: 6, hasOuterCage: true, nightMode: true } },
        alt_silhouette: { label: 'Amber Open Discharge', values: { colorway: 'amber_overload', accentColor: '#FF9E2C', radius: 1.20, arcCount: 8, hasOuterCage: false, nightMode: false } }
    },
    relatedAssets: ['arc_lightning_pillar', 'plasma_shield_dome', 'emp_shockwave_ring', 'tesla_coil_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeLightningBoltGeo, makeShockwaveRingGeo, makeCanvasDecal, mountSurfaceDecal,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tesla_cyan', 'voltaic_violet', 'amber_overload'], 'tesla_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const arcCount = clampInt(options.arcCount, 4, 8, 6);
    const hasOuterCage = options.hasOuterCage !== undefined ? Boolean(options.hasOuterCage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, arcCount, hasOuterCage, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tesla_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#12103E'],
            glow: '#00E5FF',
            iron: '#343D4B',
            copper: '#C98A40',
            ceramic: '#D4DEE8'
        },
        voltaic_violet: {
            ramp: ['#FFFFFF', '#E6B8FF', '#8A2BE2', '#1F0838'],
            glow: '#C259FF',
            iron: '#2E2B3D',
            copper: '#B89352',
            ceramic: '#CFD2E3'
        },
        amber_overload: {
            ramp: ['#FFFFFF', '#FFE885', '#FF7B00', '#4A1205'],
            glow: '#FF9E2C',
            iron: '#3D3530',
            copper: '#D49A44',
            ceramic: '#E2D8C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tesla_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rRingInner: radius * 0.50,
        rRingOuter: radius * 0.94,
        rPedestal: radius * 0.28,
        rCoil: radius * 0.14,
        pedestalTopY: radius * 0.56,
        coreY: radius * 1.08,
        rCore: radius * 0.30,
        rCage: radius * 0.68,
        rOrbitNode: radius * 0.78,
        capX: radius * 0.58,
        capZ: -radius * 0.44,
        rCap: radius * 0.13,
        capH: radius * 0.26,
        spinRpmOuter: Math.max(10, Math.round(roleProfile.idleMotion.spinRpm * 0.65)),
        spinRpmInner: -Math.max(18, Math.round(roleProfile.idleMotion.spinRpm * 1.15))
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texArcFlip = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_tesla_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.88, metalness: 0.04
    });
    const matIron = makeMat('mat_tesla_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82,
        microTexture: true, microKind: 'panel_lines'
    });
    const matCopper = makeMat('mat_tesla_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCeramic = makeMat('mat_tesla_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.44, metalness: 0.04
    });
    const matRuneMask = makeMat('mat_tesla_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matArcFlipbook = makeMat('mat_tesla_arc_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texArcFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBoltSolid = makeMat('mat_tesla_bolt_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_tesla_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.90 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.90, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_tesla_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matHvDecal = makeCanvasDecal('decal_tesla_hv_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8B03C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8B03C';
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.04, cy - h * 0.24);
        ctx.lineTo(cx - w * 0.12, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.01, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.05, cy + h * 0.25);
        ctx.lineTo(cx + w * 0.13, cy - h * 0.03);
        ctx.lineTo(cx - w * 0.01, cy - h * 0.03);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F6FA';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('HV-ARC', cx, h * 0.87, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15 });

    registerMaterialEffect(matRuneMask, { pulseHz: 1.6, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matArcFlipbook, {
        flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        pulseHz: 2.2, pulseAmpRange: [0.75, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tesla_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_iron) matByName.mat_tesla_iron.color.set(p.iron);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_ceramic) matByName.mat_tesla_ceramic.color.set(p.ceramic);
        if (matByName.mat_tesla_halo_blend) matByName.mat_tesla_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_tesla_rune_mask', 0.80, 1.55],
            ['mat_tesla_arc_flipbook', 0.85, 1.65],
            ['mat_tesla_bolt_solid', 1.05, 1.85],
            ['mat_tesla_core_solid', 1.00, 1.90],
            ['mat_tesla_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounding Base & Daylight-Contrast Backing
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rRingOuter * 1.03, 0], [L.rRingOuter * 1.03, 0.016 * L.R],
        [L.rRingOuter * 0.99, 0.024 * L.R], [0, 0.024 * L.R]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const emitterRingGeo = makeLatheProfile([
        [0, 0.016 * L.R], [L.rRingOuter * 0.96, 0.016 * L.R], [L.rRingOuter * 0.98, 0.052 * L.R],
        [L.rRingOuter * 0.91, 0.078 * L.R], [L.rRingOuter * 0.84, 0.078 * L.R],
        [L.rRingOuter * 0.80, 0.038 * L.R], [L.rPedestal * 1.05, 0.038 * L.R], [0, 0.038 * L.R]
    ], 24);
    const emitterRing = markNamedPart(makeMesh('tesla_emitter_ring', emitterRingGeo, matIron));
    animGroup.add(emitterRing);
    emitterRingGeo.dispose();

    // 2. Central Induction Coil Column & Copper Helical Winding
    const pedGeo = makeLatheProfile([
        [0, 0.024 * L.R], [L.rPedestal * 1.12, 0.024 * L.R], [L.rPedestal * 1.04, 0.11 * L.R],
        [L.rPedestal * 0.86, 0.16 * L.R], [L.rCoil * 1.18, 0.21 * L.R],
        [L.rCoil * 1.05, L.pedestalTopY * 0.88], [L.rCoil * 1.38, L.pedestalTopY * 0.95],
        [L.rCoil * 1.24, L.pedestalTopY], [0, L.pedestalTopY]
    ], 22);
    const pedMesh = markNamedPart(makeMesh('tesla_coil_pedestal', pedGeo, matIron));
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const insGeo = makeLatheProfile([
        [0, 0.19 * L.R], [L.rCoil * 1.34, 0.21 * L.R], [L.rCoil * 1.12, 0.25 * L.R],
        [L.rCoil * 1.32, 0.29 * L.R], [L.rCoil * 1.10, 0.33 * L.R],
        [L.rCoil * 1.30, 0.37 * L.R], [L.rCoil * 1.08, 0.41 * L.R],
        [L.rCoil * 1.28, 0.45 * L.R], [0, 0.46 * L.R]
    ], 20);
    const insMesh = markNamedPart(makeMesh('tesla_insulator_stack', insGeo, matCeramic));
    animGroup.add(insMesh);
    insGeo.dispose();

    const coilGeo = wrapRibbonOnSurface(L.rCoil * 1.34, 0.21 * L.R, 0.47 * L.R, {
        turns: 4.0, samples: 44, thickness: 0.022 * L.R, width: 0.028 * L.R, profile: 'round'
    });
    const coilMesh = markNamedPart(makeMesh('tesla_copper_winding', coilGeo, matCopper));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const crownTorGeo = makeLatheProfile([
        [0, L.pedestalTopY - 0.01 * L.R], [L.rCoil * 1.65, L.pedestalTopY],
        [L.rCoil * 1.82, L.pedestalTopY + 0.055 * L.R], [L.rCoil * 1.55, L.pedestalTopY + 0.095 * L.R],
        [L.rCoil * 0.72, L.pedestalTopY + 0.075 * L.R], [0, L.pedestalTopY + 0.055 * L.R]
    ], 22);
    const crownTor = markNamedPart(makeMesh('tesla_induction_crown', crownTorGeo, matCopper));
    animGroup.add(crownTor);
    crownTorGeo.dispose();

    // 3. Three Grounding Pylons + Asymmetric Side High-Voltage Capacitor Bank
    const pylonTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.058 * L.R, 1)));
    const pylonInsGeo = makeLatheProfile([
        [0, 0], [0.052 * L.R, 0], [0.068 * L.R, 0.03 * L.R], [0.046 * L.R, 0.06 * L.R],
        [0.062 * L.R, 0.09 * L.R], [0.042 * L.R, 0.12 * L.R], [0, 0.12 * L.R]
    ], 14);
    const pylonTips = [];
    for (let p = 0; p < 3; p++) {
        const ang = (p / 3) * Math.PI * 2 + Math.PI * 0.16;
        const rBaseP = L.rRingOuter * 0.89;
        const rTopP = L.rRingOuter * 0.74;
        const pBase = [Math.cos(ang) * rBaseP, 0.055 * L.R, Math.sin(ang) * rBaseP];
        const pMid = [Math.cos(ang) * rTopP, 0.44 * L.R, Math.sin(ang) * rTopP];
        const pTip = [Math.cos(ang) * (rTopP - 0.04 * L.R), 0.56 * L.R, Math.sin(ang) * (rTopP - 0.04 * L.R)];
        pylonTips.push(pTip);

        const strut = makeStrutBetween(`tesla_ground_pylon_${p + 1}`, pBase, pMid, [0.042 * L.R, 0.030 * L.R], matIron, {
            embed: 0.018 * L.R, radialSeg: 10, parent: animGroup
        });
        markNamedPart(strut);

        const ins = makeMesh(`tesla_pylon_insulator_${p + 1}`, pylonInsGeo, matCeramic);
        ins.position.set(pMid[0], pMid[1] - 0.01 * L.R, pMid[2]);
        ins.lookAt(0, L.coreY, 0);
        ins.rotateX(Math.PI * 0.5);
        animGroup.add(ins);

        const tip = makeMesh(`tesla_pylon_terminal_${p + 1}`, pylonTipGeo, matCopper);
        tip.position.set(pTip[0], pTip[1], pTip[2]);
        animGroup.add(tip);
    }
    pylonTipGeo.dispose();
    pylonInsGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0.02 * L.R], [L.rCap * 1.08, 0.02 * L.R], [L.rCap * 1.08, 0.06 * L.R],
        [L.rCap, 0.075 * L.R], [L.rCap, L.capH - 0.025 * L.R],
        [L.rCap * 0.92, L.capH], [0, L.capH]
    ], 18);
    const capBank = markNamedPart(makeMesh('tesla_capacitor_bank', capGeo, matIron));
    capBank.position.set(L.capX, 0, L.capZ);
    animGroup.add(capBank);
    capGeo.dispose();

    const capCollarGeo = makeRoundedBox(L.rCap * 1.15, 0.055 * L.R, L.rCap * 0.62, 0.014 * L.R, 2);
    const capCollar = makeMesh('tesla_capacitor_terminal', capCollarGeo, matCopper);
    capCollar.position.set(L.capX, L.capH * 0.52, L.capZ + L.rCap * 0.85);
    animGroup.add(capCollar);
    capCollarGeo.dispose();

    makeStrutBetween('tesla_capacitor_busbar',
        [L.capX - L.rCap * 0.72, L.capH * 0.58, L.capZ + L.rCap * 0.35],
        [L.rPedestal * 0.75, 0.14 * L.R, -L.rPedestal * 0.42],
        0.022 * L.R, matCopper, { embed: 0.02 * L.R, radialSeg: 8, parent: animGroup }
    );

    mountSurfaceDecal('decal_hv_badge', capBank, matHvDecal, [L.rCap * 1.56, L.rCap * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: false, parent: animGroup
    });

    // 4. Outer Rotating Ground Discharge Field & Orbiting Collector Nodes
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.036 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: L.spinRpmOuter, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const groundDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.62, L.rRingOuter * 0.84, 28);
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = makeMesh('vfx_ground_discharge_disc', groundDiscGeo, matRuneMask, false);
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * L.R, 0)));
    const nodeRingGeo = makeLatheProfile([
        [0.055 * L.R, -0.016 * L.R], [0.095 * L.R, -0.016 * L.R],
        [0.095 * L.R, 0.016 * L.R], [0.055 * L.R, 0.016 * L.R]
    ], 12);
    const orbitNodeWorld = [];
    for (let i = 0; i < arcCount; i++) {
        const ang = (i / arcCount) * Math.PI * 2;
        const elev = (i % 2 === 0 ? 0.14 : -0.14) * L.R;
        const nx = Math.cos(ang) * L.rOrbitNode;
        const ny = L.coreY - 0.036 * L.R + elev;
        const nz = Math.sin(ang) * L.rOrbitNode;
        orbitNodeWorld.push([nx, elev, nz]);

        const nodeM = makeMesh(`tesla_collector_node_${i + 1}`, nodeGeo, matCopper);
        nodeM.position.set(nx, ny, nz);
        nodeM.rotation.set(0.28, ang, 0.22);
        nodeM.userData.allowFloat = true;
        ringOuterPivot.add(nodeM);

        const collarM = makeMesh(`tesla_collector_collar_${i + 1}`, nodeRingGeo, matIron);
        collarM.position.set(nx, ny, nz);
        collarM.rotation.set(0.28, ang, 0.22);
        collarM.userData.allowFloat = true;
        ringOuterPivot.add(collarM);
    }
    nodeGeo.dispose();
    nodeRingGeo.dispose();

    // 5. Inner Counter-Rotating Lightning Arc Array & Optional Faraday Gyro Cage
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: L.spinRpmInner, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.9 }
    }));

    for (let i = 0; i < arcCount; i++) {
        const ang = (i / arcCount) * Math.PI * 2 + 0.18;
        const targetElev = (i % 2 === 0 ? 0.16 : -0.18) * L.R;
        const pStart = [
            Math.cos(ang) * L.rCore * 0.72,
            targetElev * 0.28,
            Math.sin(ang) * L.rCore * 0.72
        ];
        const pEnd = [
            Math.cos(ang) * L.rOrbitNode * 0.92,
            targetElev,
            Math.sin(ang) * L.rOrbitNode * 0.92
        ];
        const boltGeo = makeLightningBoltGeo(pStart, pEnd, {
            segments: 9, jaggedness: 0.10 * L.R, radius: 0.015 * L.R,
            branches: 2, seed: 131 + i * 47
        });
        const boltM = makeMesh(`vfx_tesla_arc_${i + 1}`, boltGeo, matBoltSolid, false);
        boltM.userData.allowFloat = true;
        ringInnerPivot.add(boltM);
        boltGeo.dispose();
    }

    // Vertical plasma feeder arc from induction crown up to central discharge sphere
    const feederGeo = makeLightningBoltGeo(
        [0, L.pedestalTopY + 0.06 * L.R - L.coreY, 0],
        [0, -L.rCore * 0.72, 0],
        { segments: 8, jaggedness: 0.055 * L.R, radius: 0.020 * L.R, branches: 2, seed: 907 }
    );
    const feederBolt = markNamedPart(makeMesh('vfx_feeder_arc', feederGeo, matBoltSolid, false));
    feederBolt.userData.allowFloat = true;
    ringInnerPivot.add(feederBolt);
    feederGeo.dispose();

    // Ground-pylon discharge arcs (static between pylon tips and lower plasma aura)
    for (let p = 0; p < pylonTips.length; p++) {
        const pt = pylonTips[p];
        const pGroundArc = makeLightningBoltGeo(
            pt,
            [pt[0] * 0.36, L.coreY - L.rCore * 0.58, pt[2] * 0.36],
            { segments: 7, jaggedness: 0.065 * L.R, radius: 0.012 * L.R, branches: 1, seed: 419 + p * 73 }
        );
        const gArcM = makeMesh(`vfx_pylon_arc_${p + 1}`, pGroundArc, matBoltSolid, false);
        gArcM.userData.allowFloat = true;
        animGroup.add(gArcM);
        pGroundArc.dispose();
    }

    if (hasOuterCage) {
        for (let s = 0; s < 3; s++) {
            const arcGeo = makeShockwaveRingGeo(L.rCage * 0.88, L.rCage * 1.12, 0.14 * L.R, {
                arcDeg: 105, startDeg: s * 120, waveCount: 4
            });
            const arcM = makeMesh(`vfx_electric_ribbon_${s + 1}`, arcGeo, matArcFlipbook, false);
            arcM.rotation.set((s - 1) * 0.24, 0, (s === 1 ? 0.22 : -0.18));
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }

        const capNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.044 * L.R, 0)));
        for (let h = 0; h < 2; h++) {
            const startAng = h * Math.PI + 0.25;
            const pts = [];
            for (let k = 0; k <= 10; k++) {
                const t = k / 10;
                const a = startAng + t * Math.PI * 0.68;
                const tiltY = Math.sin(t * Math.PI) * 0.28 * L.R * (h === 0 ? 1 : -1);
                pts.push([Math.cos(a) * L.rCage, tiltY, Math.sin(a) * L.rCage]);
            }
            const cageArcGeo = makeTaperedTube(pts, 0.022 * L.R, 14, 8, { profile: 'round' });
            const cageArc = markNamedPart(makeMesh(`tesla_faraday_arc_${h + 1}`, cageArcGeo, matCopper));
            cageArc.userData.allowFloat = true;
            ringInnerPivot.add(cageArc);
            cageArcGeo.dispose();

            for (const endIdx of [0, pts.length - 1]) {
                const ep = pts[endIdx];
                const capM = makeMesh(`tesla_faraday_cap_${h + 1}_${endIdx === 0 ? 'a' : 'b'}`, capNodeGeo, matIron);
                capM.position.set(ep[0], ep[1], ep[2]);
                capM.userData.allowFloat = true;
                ringInnerPivot.add(capM);
            }
        }
        capNodeGeo.dispose();
    }

    // 6. Floating Plasma Discharge Sphere Core (Single BLEND Halo + Standard core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 1.0 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const sphereGeo = new THREE.IcosahedronGeometry(L.rCore, 2);
    const shellPair = makeVolumetricShellPair('vfx_tesla_sphere', sphereGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    sphereGeo.dispose();

    const polarCapGeo = makeLatheProfile([
        [0, 0], [0.075 * L.R, 0], [0.058 * L.R, 0.045 * L.R], [0.022 * L.R, 0.085 * L.R], [0, 0.095 * L.R]
    ], 14);
    for (const [idx, sgn] of [1, -1].entries()) {
        const polarCap = makeMesh(`tesla_sphere_pole_${idx === 0 ? 'top' : 'bot'}`, polarCapGeo, matCopper);
        polarCap.position.set(0, sgn * L.rCore * 0.70, 0);
        if (sgn < 0) polarCap.rotation.x = Math.PI;
        polarCap.userData.allowFloat = true;
        corePivot.add(polarCap);
    }
    polarCapGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_plasma_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 1.24, (m % 2 === 0 ? 0.14 : -0.14) * L.R, Math.sin(ma) * L.rCore * 1.24);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact'], provides: 'vfx_status'
    });
    addSocket('port_a', animGroup, [L.capX + L.rCap * 1.08, L.capH * 0.50, L.capZ], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(animGroup, { name: 'col_tesla_bounds', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({
        name: 'col_tesla_sphere', type: 'sphere', parentNode: floatPivot,
        center: [0, 0, 0], radius: L.rCore * 1.12, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}