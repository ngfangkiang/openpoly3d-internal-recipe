// Asset: glowing_plasma_cell_pack | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Trooper Energy Cell Pickup (handheld_showcase, 4-view vinyl_chibi detail)
// Interfaces: core_pivot (energy_core idle spin), pickup_center, top_stack, box collider

export const meta = {
    id: 'glowing_plasma_cell_pack',
    name: 'Glowing Plasma Cell Pack',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'energy_recharge', 'sci_fi_power_cell'],
    sceneTags: ['plasma', 'energy_cell', 'battery', 'powerup', 'pickup', 'scifi', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.78, min: 0.35, max: 0.95, step: 0.10 },
        packStyle: { type: 'select', group: 'structure', default: 'twin_cell', options: ['single_core', 'twin_cell', 'tri_cluster'] },
        hasArmorCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Twin-Cell Plasma Pack',
            values: { rarity: 'epic', accentColor: '', chargeLevel: 0.78, packStyle: 'twin_cell', hasArmorCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single Cell',
            values: { rarity: 'rare', accentColor: '', chargeLevel: 0.45, packStyle: 'single_core', hasArmorCage: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Overcharged Tri-Cluster',
            values: { rarity: 'legendary', accentColor: '', chargeLevel: 0.95, packStyle: 'tri_cluster', hasArmorCage: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Overdrive Core',
            values: { rarity: 'epic', accentColor: '#00E5FF', chargeLevel: 0.85, packStyle: 'twin_cell', hasArmorCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Heavy Canister',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', chargeLevel: 0.65, packStyle: 'single_core', hasArmorCage: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scifi_med_stim_injector', 'orbital_shield_capacitor', 'tactical_ammo_crate', 'plasma_pulse_carbine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.35, 0.95, 0.78);
    const packStyle = pick(options.packStyle, ['single_core', 'twin_cell', 'tri_cluster'], 'twin_cell');
    const hasArmorCage = options.hasArmorCage !== undefined ? Boolean(options.hasArmorCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, chargeLevel, packStyle, hasArmorCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { chassis: '#3C4858', trim: '#7A889B', brass: '#B8C4D0', plasma: '#00E5FF', band: '#2F6FD6' },
        epic: { chassis: '#333C4B', trim: '#8A96A8', brass: '#D4A24C', plasma: '#A371F7', band: '#00E5FF' },
        legendary: { chassis: '#2D3440', trim: '#A8B4C2', brass: '#E6B84C', plasma: '#FF9E2C', band: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const plasmaHex = resolveHex(accentColor, pal.plasma);

    const isMulti = packStyle !== 'single_core';
    const isTri = packStyle === 'tri_cluster';

    const L = strictLayout({
        S,
        footH: 0.018 * S,
        baseW: (isMulti ? 0.38 : 0.22) * S,
        baseD: (isTri ? 0.34 : 0.20) * S,
        baseH: 0.074 * S,
        chamberH: 0.225 * S,
        topCapH: 0.064 * S,
        rGlass: 0.068 * S,
        rCore: 0.044 * S,
        rSubGlass: 0.040 * S,
        rSubCore: 0.025 * S,
        subOffsetX: 0.132 * S,
        subOffsetZ: -0.120 * S,
        rGauge: 0.032 * S,
        rBolt: 0.0085 * S,
        baseBotY: 0.012 * S,
        baseTopY: 0.086 * S,
        chamberTopY: 0.311 * S,
        topCapTopY: 0.375 * S,
        coreCenterY: 0.198 * S,
        handleTopY: 0.438 * S
    });

    const matChassis = makeMat('mat_cell_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRubber = makeMat('mat_cell_rubber', 'secondary_trim', {
        color: '#252A32', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cell_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matAccentBand = makeMat('mat_cell_band', 'cloth_accent', {
        color: pal.band, roughness: 0.38, metalness: 0.12
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matPlasma = makeMat('mat_plasma_core', 'emissive_core', {
        color: plasmaHex, roughness: 0.14, metalness: 0.04,
        emissive: plasmaHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: plasmaHex, dayEmissiveIntensity: 0.40,
        nightEmissive: plasmaHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 1.25, pulseAmpRange: [0.85, 1.15] });

    const matTelemetryDecal = makeCanvasDecal('mat_cell_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E2F1FF';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('PLASMA MK-IV', 28, 66, w - 56);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(`CHG ${Math.round(chargeLevel * 100)}% // 480KV`, 28, 108, w - 56);
        const bars = 8;
        const activeBars = Math.max(1, Math.round(chargeLevel * bars));
        const bw = (w - 84) / bars;
        for (let i = 0; i < bars; i++) {
            ctx.fillStyle = i < activeBars ? plasmaHex : '#263241';
            ctx.fillRect(28 + i * (bw + 4), 132, bw - 2, 52);
        }
        ctx.fillStyle = '#F59E0B';
        for (let x = 28; x < w - 40; x += 48) {
            ctx.fillRect(x, 204, 26, 20);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.20,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.85
    });

    const matRearHazardDecal = makeCanvasDecal('mat_cell_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#EAB308';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i - 20, 44);
            ctx.lineTo(i - 42, 44);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('DOCK PORT 01', 26, 106, w - 52);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CAUTION: HIGH FLUX', 26, 148, w - 52);
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 512, height: 192, transparent: false, roughness: 0.42, metalness: 0.12 });

    const matGaugeDecal = makeCanvasDecal('mat_cell_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.75) + (i / 10) * (Math.PI * 1.5);
            const r0 = r * 0.68, r1 = r * 0.86;
            ctx.strokeStyle = i >= 8 ? '#EF4444' : '#38BDF8';
            ctx.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        const needleAng = (Math.PI * 0.75) + chargeLevel * (Math.PI * 1.5);
        ctx.strokeStyle = '#F97316';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleAng) * r * 0.66, cy + Math.sin(needleAng) * r * 0.66);
        ctx.stroke();
        ctx.fillStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.18, metalness: 0.08,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.18,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const glow = rHex(applied.accentColor, p.plasma);
        if (matByName.mat_cell_chassis) matByName.mat_cell_chassis.color.set(p.chassis);
        if (matByName.mat_cell_metal) matByName.mat_cell_metal.color.set(p.trim);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_band) matByName.mat_cell_band.color.set(p.band);
        if (matByName.mat_plasma_core) {
            matByName.mat_plasma_core.color.set(glow);
            setDayEmissive(matByName.mat_plasma_core, glow, 0.40);
            setNightEmissive(matByName.mat_plasma_core, glow, 1.45);
        }
    });

    // 1. Primary Base Plinth & Anti-Slip Rubber Feet (y = 0 grounded)
    const footGeo = makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.008 * S, 1, 2.4);
    const fx = L.baseW * 0.34;
    const fz = L.baseD * 0.32;
    for (const [idx, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const foot = makeMesh(`base_foot_${idx}`, footGeo, matRubber);
        foot.position.set(sx * fx, L.footH * 0.5, sz * fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, 2, 2.8, 0.94));
    const baseMesh = markNamedPart(makeMesh('cell_base_plinth', baseGeo, matChassis));
    baseMesh.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const baseBumperGeo = makeRoundedBox(L.baseW + 0.014 * S, 0.022 * S, L.baseD + 0.014 * S, 0.008 * S, 1, 2.6);
    const baseBumper = makeMesh('cell_base_bumper', baseBumperGeo, matRubber);
    baseBumper.position.set(0, L.baseBotY + 0.016 * S, 0);
    animGroup.add(baseBumper);
    baseBumperGeo.dispose();

    const baseBandGeo = makeRoundedBox(L.baseW - 0.010 * S, 0.012 * S, L.baseD - 0.010 * S, 0.004 * S, 1, 2.5);
    const baseBand = makeMesh('cell_base_accent_band', baseBandGeo, matAccentBand);
    baseBand.position.set(0, L.baseTopY - 0.010 * S, 0);
    animGroup.add(baseBand);
    baseBandGeo.dispose();

    // 2. Front Telemetry Bay & Rear Power-Dock Bay (front_34 & back_34 detail)
    const frontBayW = Math.min(L.baseW * 0.66, 0.165 * S);
    const frontBayH = L.baseH * 0.64;
    const frontBayD = 0.022 * S;
    const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(frontBayW, frontBayH, frontBayD, 0.008 * S, 0.006 * S, 0.003 * S, { face: '+z' }));
    const frontBayMesh = markNamedPart(makeMesh('cell_front_telemetry_bay', frontBayGeo, matMetal));
    frontBayMesh.position.set(0, L.baseBotY + L.baseH * 0.52, L.baseD * 0.5 + 0.002 * S);
    animGroup.add(frontBayMesh);
    frontBayGeo.dispose();

    mountSurfaceDecal('decal_telemetry_screen', frontBayMesh, matTelemetryDecal, [frontBayW - 0.020 * S, frontBayH - 0.018 * S], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.006 * S
    });

    const rearBayW = Math.min(L.baseW * 0.62, 0.155 * S);
    const rearBayH = L.baseH * 0.60;
    const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(rearBayW, rearBayH, frontBayD, 0.008 * S, 0.006 * S, 0.003 * S, { face: '-z' }));
    const rearBayMesh = markNamedPart(makeMesh('cell_rear_dock_bay', rearBayGeo, matMetal));
    rearBayMesh.position.set(0, L.baseBotY + L.baseH * 0.52, -(L.baseD * 0.5 + 0.002 * S));
    animGroup.add(rearBayMesh);
    rearBayGeo.dispose();

    mountSurfaceDecal('decal_rear_hazard', rearBayMesh, matRearHazardDecal, [rearBayW - 0.020 * S, rearBayH - 0.018 * S], {
        face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.006 * S
    });

    const dockPinGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.022 * S, 8);
    dockPinGeo.rotateX(Math.PI * 0.5);
    for (const [pi, sx] of [[1, -1], [2, 1]]) {
        const pin = makeMesh(`rear_dock_pin_${pi}`, dockPinGeo, matBrass);
        pin.position.set(sx * (rearBayW * 0.5 + 0.014 * S), L.baseBotY + L.baseH * 0.50, -(L.baseD * 0.5 + 0.004 * S));
        animGroup.add(pin);
    }
    dockPinGeo.dispose();

    // 3. Top Manifold Cap & Pressure Gauge (top_down detail)
    const topCapW = L.baseW * 0.94;
    const topCapD = L.baseD * 0.92;
    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(topCapW, L.topCapH, topCapD, 0.016 * S, 2, 2.8, 1.05));
    const topCapMesh = markNamedPart(makeMesh('cell_top_manifold_cap', topCapGeo, matChassis));
    topCapMesh.position.set(0, L.chamberTopY + L.topCapH * 0.5 - 0.006 * S, 0);
    animGroup.add(topCapMesh);
    topCapGeo.dispose();

    const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(topCapW * 0.78, 0.016 * S, topCapD * 0.78, 0.006 * S, 1, 2.6));
    const topCollar = makeMesh('cell_top_collar_plate', topCollarGeo, matMetal);
    topCollar.position.set(0, L.topCapTopY - 0.002 * S, 0);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    const gaugeZ = isTri ? 0.068 * S : 0.042 * S;
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.012 * S],
        [L.rGauge * 0.98, 0.018 * S], [0, 0.018 * S]
    ], 16));
    const gaugeMesh = markNamedPart(makeMesh('top_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.position.set(0, L.topCapTopY + 0.002 * S, gaugeZ);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    mountSurfaceDecal('decal_pressure_gauge', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 4. Central Plasma Containment Chamber + Spinning core_pivot
    const mainSocketBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGlass * 1.24, 0], [L.rGlass * 1.20, 0.022 * S],
        [L.rGlass * 1.04, 0.028 * S], [0, 0.028 * S]
    ], 16));
    const mainSocketBot = makeMesh('main_chamber_collar_bot', mainSocketBotGeo, matMetal);
    mainSocketBot.position.set(0, L.baseTopY - 0.006 * S, 0);
    animGroup.add(mainSocketBot);

    const mainSocketTop = makeMesh('main_chamber_collar_top', mainSocketBotGeo, matMetal);
    mainSocketTop.rotation.x = Math.PI;
    mainSocketTop.position.set(0, L.chamberTopY + 0.006 * S, 0);
    animGroup.add(mainSocketTop);
    mainSocketBotGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, L.baseTopY - 0.010 * S],
        [L.rGlass * 0.96, L.baseTopY - 0.010 * S],
        [L.rGlass, L.baseTopY + 0.018 * S],
        [L.rGlass, L.chamberTopY - 0.018 * S],
        [L.rGlass * 0.96, L.chamberTopY + 0.010 * S],
        [0, L.chamberTopY + 0.010 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('plasma_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const coreBotY = L.baseTopY + 0.018 * S;
    const coreSpanH = (L.chamberH - 0.036 * S) * chargeLevel;
    const coreTopY = coreBotY + coreSpanH;
    const coreGeo = makeLatheProfile([
        [0, coreBotY],
        [L.rCore * 0.72, coreBotY],
        [L.rCore, coreBotY + 0.014 * S],
        [L.rCore * 0.96, coreTopY - 0.014 * S],
        [L.rCore * 0.76, coreTopY],
        [0, coreTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('plasma_core_column', coreGeo, matPlasma, false)));
    coreGeo.dispose();

    const emitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCore * 0.92, 0], [L.rCore * 0.54, 0.026 * S], [0, 0.030 * S]
    ], 12));
    const emitterBot = makeMesh('core_emitter_bot', emitterGeo, matBrass);
    emitterBot.position.set(0, L.baseTopY + 0.004 * S, 0);
    animGroup.add(emitterBot);

    const emitterTop = makeMesh('core_emitter_top', emitterGeo, matBrass);
    emitterTop.rotation.x = Math.PI;
    emitterTop.position.set(0, L.chamberTopY - 0.004 * S, 0);
    animGroup.add(emitterTop);
    emitterGeo.dispose();

    // Articulated core_pivot for animated internal plasma coils & flux rings
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.9 }
    });

    const coilHalfH = L.chamberH * 0.36;
    const rHelix = L.rCore + 0.010 * S;
    for (let strand = 0; strand < 2; strand++) {
        const pts = [];
        const phase = strand * Math.PI;
        for (let k = 0; k <= 12; k++) {
            const u = k / 12;
            const ang = phase + u * Math.PI * 2.2;
            const y = -coilHalfH + u * (coilHalfH * 2);
            pts.push([Math.cos(ang) * rHelix, y, Math.sin(ang) * rHelix]);
        }
        const coilGeo = makeTaperedTube(pts, 0.0042 * S, 16, 6, { profile: 'round' });
        corePivot.add(makeMesh(`plasma_helix_coil_${strand + 1}`, coilGeo, matBrass, false));
        coilGeo.dispose();
    }

    const fluxNodeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3;
        const ny = (i - 1) * 0.036 * S;
        const node = makeMesh(`plasma_flux_node_${i + 1}`, fluxNodeGeo, matPlasma, false);
        node.position.set(Math.cos(a) * (L.rCore * 0.88), ny, Math.sin(a) * (L.rCore * 0.88));
        corePivot.add(node);
    }
    fluxNodeGeo.dispose();

    // 5. Auxiliary Sub-Cells for twin_cell and tri_cluster packStyle
    const buildSubCell = (tag, cx, cz) => {
        const subCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSubGlass * 1.24, 0], [L.rSubGlass * 1.18, 0.018 * S], [0, 0.018 * S]
        ], 12));
        const scBot = makeMesh(`sub_cell_${tag}_collar_bot`, subCollarGeo, matMetal);
        scBot.position.set(cx, L.baseTopY - 0.006 * S, cz);
        animGroup.add(scBot);

        const scTop = makeMesh(`sub_cell_${tag}_collar_top`, subCollarGeo, matMetal);
        scTop.rotation.x = Math.PI;
        scTop.position.set(cx, L.chamberTopY + 0.006 * S, cz);
        animGroup.add(scTop);
        subCollarGeo.dispose();

        const sGlassGeo = makeLatheProfile([
            [0, L.baseTopY - 0.008 * S],
            [L.rSubGlass, L.baseTopY + 0.010 * S],
            [L.rSubGlass, L.chamberTopY - 0.010 * S],
            [0, L.chamberTopY + 0.008 * S]
        ], 14);
        const sGlass = makeMesh(`sub_cell_${tag}_glass`, sGlassGeo, matGlass, false);
        sGlass.position.set(cx, 0, cz);
        animGroup.add(sGlass);
        sGlassGeo.dispose();

        const sTopY = coreBotY + (L.chamberH - 0.036 * S) * Math.min(0.95, chargeLevel * 0.92 + 0.04);
        const sCoreGeo = makeLatheProfile([
            [0, coreBotY],
            [L.rSubCore, coreBotY + 0.010 * S],
            [L.rSubCore, sTopY - 0.010 * S],
            [0, sTopY]
        ], 12);
        const sCore = makeMesh(`sub_cell_${tag}_core`, sCoreGeo, matPlasma, false);
        sCore.position.set(cx, 0, cz);
        animGroup.add(sCore);
        sCoreGeo.dispose();

        const bridgeYBot = L.baseTopY + 0.032 * S;
        const bridgeYTop = L.chamberTopY - 0.032 * S;
        makeStrutBetween(`manifold_bridge_${tag}_bot`, [0, bridgeYBot, 0], [cx, bridgeYBot, cz], 0.009 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
        makeStrutBetween(`manifold_bridge_${tag}_top`, [0, bridgeYTop, 0], [cx, bridgeYTop, cz], 0.009 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
    };

    if (isMulti) {
        buildSubCell('l', L.subOffsetX, 0);
        buildSubCell('r', -L.subOffsetX, 0);
    }
    if (isTri) {
        buildSubCell('rear', 0, L.subOffsetZ);
    }

    // 6. Optional Protective Armor Cage, Corner Struts & Ergonomic Carry Handle
    if (hasArmorCage) {
        const railX = L.baseW * 0.41;
        const railZ = L.baseD * 0.37;
        for (const [ri, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
            makeStrutBetween(
                `cage_pillar_${ri}`,
                [sx * railX, L.baseTopY - 0.010 * S, sz * railZ],
                [sx * railX * 0.94, L.chamberTopY + 0.010 * S, sz * railZ * 0.94],
                [0.011 * S, 0.0095 * S],
                matMetal,
                { embed: 0.010 * S, parent: animGroup }
            );
        }

        const midRingY = L.coreCenterY;
        const ringHalfW = railX + 0.004 * S;
        const ringHalfD = railZ + 0.004 * S;
        const guardLoopPts = [
            [-ringHalfW, midRingY, ringHalfD],
            [ringHalfW, midRingY, ringHalfD],
            [ringHalfW, midRingY, -ringHalfD],
            [-ringHalfW, midRingY, -ringHalfD],
            [-ringHalfW, midRingY, ringHalfD]
        ];
        const guardLoopGeo = makeTaperedTube(guardLoopPts, 0.0075 * S, 20, 6, { profile: 'strap', closed: true });
        animGroup.add(markNamedPart(makeMesh('cage_mid_guard_band', guardLoopGeo, matRubber)));
        guardLoopGeo.dispose();

        const handleZ = -0.024 * S;
        const handleSpanX = Math.min(L.baseW * 0.32, 0.088 * S);
        const handlePts = [
            [-handleSpanX, L.topCapTopY - 0.010 * S, handleZ],
            [-handleSpanX * 0.92, L.handleTopY - 0.006 * S, handleZ],
            [0, L.handleTopY, handleZ],
            [handleSpanX * 0.92, L.handleTopY - 0.006 * S, handleZ],
            [handleSpanX, L.topCapTopY - 0.010 * S, handleZ]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('cell_carry_handle', handleGeo, matMetal)));
        handleGeo.dispose();

        const gripGeo = makeRoundedBox(handleSpanX * 1.15, 0.026 * S, 0.028 * S, 0.009 * S, 1, 2.5);
        const gripMesh = makeMesh('cell_handle_rubber_grip', gripGeo, matRubber);
        gripMesh.position.set(0, L.handleTopY, handleZ);
        animGroup.add(gripMesh);
        gripGeo.dispose();
    }

    // 7. Tertiary Hardware Rivets & Rear Jumper Conduit (all presets)
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
    const bx = topCapW * 0.36;
    const bz = topCapD * 0.34;
    for (const [bi, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const bolt = makeMesh(`top_hex_bolt_${bi}`, boltGeo, matBrass);
        bolt.position.set(sx * bx, L.topCapTopY + 0.002 * S, sz * bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const cableZ = -(L.baseD * 0.38);
    const cablePts = [
        [-0.042 * S, L.baseTopY - 0.008 * S, cableZ],
        [-0.056 * S, L.coreCenterY, cableZ - 0.018 * S],
        [-0.036 * S, L.chamberTopY + 0.008 * S, cableZ]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.007 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('rear_flux_conduit', cableGeo, matRubber));
    cableGeo.dispose();

    // 8. Standard Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, hasArmorCage ? L.handleTopY + 0.014 * S : L.topCapTopY + 0.020 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_plasma_cell_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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