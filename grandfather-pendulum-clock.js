// Asset: grandfather_pendulum_clock | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'grandfather_pendulum_clock',
    name: 'Grandfather Pendulum Clock',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['openable_cabinet', 'pendulum_clock', 'timepiece_display'],
    sceneTags: ['clock', 'grandfather_clock', 'furniture', 'interior', 'antique', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heirloom_walnut', options: ['heirloom_walnut', 'royal_mahogany', 'antique_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clockHeight: { type: 'number', group: 'proportion', default: 2.00, min: 1.75, max: 2.25, step: 0.10 },
        crownStyle: { type: 'select', group: 'structure', default: 'swan_neck', options: ['swan_neck', 'flat_dentil', 'spire_crest'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heirloom Walnut', values: { colorway: 'heirloom_walnut', accentColor: '', clockHeight: 2.00, crownStyle: 'swan_neck', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ebony', values: { colorway: 'antique_ebony', accentColor: '', clockHeight: 1.75, crownStyle: 'flat_dentil', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Spire Open', values: { colorway: 'royal_mahogany', accentColor: '', clockHeight: 2.25, crownStyle: 'spire_crest', openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Chime', values: { colorway: 'heirloom_walnut', accentColor: '#FF9E2C', clockHeight: 2.00, crownStyle: 'swan_neck', openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Royal Gothic Spire', values: { colorway: 'royal_mahogany', accentColor: '#00E5FF', clockHeight: 1.90, crownStyle: 'spire_crest', openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['antique_writing_bureau', 'victorian_wingback_armchair', 'ornate_fireplace_mantel', 'brass_reading_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heirloom_walnut', 'royal_mahogany', 'antique_ebony'], 'heirloom_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clockHeight = clamp(options.clockHeight, 1.75, 2.25, 2.00);
    const crownStyle = pick(options.crownStyle, ['swan_neck', 'flat_dentil', 'spire_crest'], 'swan_neck');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, clockHeight, crownStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heirloom_walnut: { wood: '#7D4E2A', woodDark: '#4E2E17', brass: '#D4A24C', iron: '#353B44', velvet: '#5E1F2A', dialBg: '#FFF4DC', glow: '#FF9E2C' },
        royal_mahogany: { wood: '#6A2A22', woodDark: '#3F1713', brass: '#E0B25A', iron: '#2F333B', velvet: '#1F4B3B', dialBg: '#FDF2D6', glow: '#FFB84D' },
        antique_ebony: { wood: '#363230', woodDark: '#211E1D', brass: '#C8A86B', iron: '#4B525C', velvet: '#273554', dialBg: '#F4EFE4', glow: '#7FE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.heirloom_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = clockHeight * S;
    const footH = 0.052 * S;
    const plinthH = 0.056 * S;
    const pedH = Math.max(0.26 * S, totalH * 0.165);
    const baseCapH = 0.040 * S;
    const baseTopY = footH + plinthH + pedH + baseCapH - 0.012 * S;
    const waistH = Math.max(0.70 * S, totalH * 0.425);
    const waistTopY = baseTopY + waistH;
    const throatH = 0.036 * S;
    const hoodH = Math.max(0.38 * S, totalH * 0.215);
    const hoodBotY = waistTopY + throatH - 0.008 * S;
    const hoodTopY = hoodBotY + hoodH;
    const corniceH = 0.042 * S;

    const L = strictLayout({
        S, totalH, footH, plinthH, pedH, baseCapH, baseTopY,
        waistH, waistTopY, throatH, hoodH, hoodBotY, hoodTopY, corniceH,
        baseW: 0.56 * S, baseD: 0.34 * S,
        pedW: 0.50 * S, pedD: 0.30 * S,
        waistW: 0.41 * S, waistD: 0.25 * S,
        hoodW: 0.48 * S, hoodD: 0.30 * S,
        doorW: 0.345 * S, doorH: waistH - 0.068 * S, doorThick: 0.024 * S,
        rDial: 0.152 * S, rBob: 0.070 * S, rWeight: 0.023 * S,
        pendulumLen: waistH * 0.64,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_clock_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, aoMode: 'warm', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_clock_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoMode: 'warm', microKind: 'wood'
    });
    const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matVelvet = makeMat('mat_clock_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#FFF9EB');
        grad.addColorStop(0.82, pal.dialBg);
        grad.addColorStop(1, '#D8C296');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#9A6F2C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#2B2118';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.63, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 60; i++) {
            const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = r * (isMajor ? 0.80 : 0.83);
            const r1 = r * 0.86;
            ctx.strokeStyle = '#2B2118';
            ctx.lineWidth = isMajor ? 4 : 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx.fillStyle = '#1E1710';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const tx = cx + Math.cos(a) * r * 0.725;
            const ty = cy + Math.sin(a) * r * 0.725;
            ctx.save();
            ctx.translate(tx, ty);
            ctx.rotate(a + Math.PI * 0.5);
            ctx.fillText(numerals[i], 0, 0, 62);
            ctx.restore();
        }

        ctx.fillStyle = '#1B2D52';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.30, r * 0.16, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F7C948';
        ctx.beginPath();
        ctx.arc(cx - r * 0.03, cy - r * 0.36, r * 0.055, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#5A4021';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.fillText('TEMPUS FUGIT', cx, cy + r * 0.32, r * 0.85);
    }, {
        size: 512, clipCircle: true, roughness: 0.34, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_clock_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C9963F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3C12';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B1B08';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HOROLOGIUM', w * 0.5, h * 0.38, w * 0.82);
        ctx.font = 'bold 22px Georgia, serif';
        ctx.fillText('ANNO · 1887', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 256, height: 128, transparent: false, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heirloom_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
        if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.woodDark);
        if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
        if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
        if (matByName.mat_clock_velvet) matByName.mat_clock_velvet.color.set(p.velvet);
        if (matByName.mat_clock_glow) {
            matByName.mat_clock_glow.color.set(g);
            setDayEmissive(matByName.mat_clock_glow, g, 0.18);
            setNightEmissive(matByName.mat_clock_glow, g, 1.45);
        }
        if (matByName.mat_clock_dial_decal) {
            setDayEmissive(matByName.mat_clock_dial_decal, g, 0.04);
            setNightEmissive(matByName.mat_clock_dial_decal, g, 0.42);
        }
    });

    // ---- 1. Sculpted Bun Feet & Base Plinth ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.042 * S, L.footH * 0.42],
        [0.036 * S, L.footH * 0.82], [0.030 * S, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`clock_foot_${tag}`, footGeo, matWoodDark);
            foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), 0, sz * (L.baseD * 0.5 - 0.058 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('clock_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.014 * S, 2, L.smooth)), matWoodDark));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthMesh);

    const pedY = L.footH + L.plinthH + L.pedH * 0.5 - 0.012 * S;
    const pedMesh = markNamedPart(makeMesh('clock_base_pedestal', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.055 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' }), matWood));
    pedMesh.position.set(0, pedY, 0);
    animGroup.add(pedMesh);

    const plaqueFrame = makeMesh('clock_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, pedMesh, '+z', -0.002 * S, [0, 0, -0.022 * S], animGroup);
    mountSurfaceDecal('clock_plaque_face', plaqueFrame, matPlaqueDecal, [0.145 * S, 0.060 * S], { face: '+z', surfaceOffset: 0.0045 });

    const baseCapMesh = makeMesh('clock_base_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.042 * S, L.baseCapH, L.pedD + 0.036 * S, 0.012 * S, 2, L.smooth)), matWoodDark);
    baseCapMesh.position.set(0, L.baseTopY - L.baseCapH * 0.5 + 0.004 * S, 0);
    animGroup.add(baseCapMesh);

    // ---- 2. Recessed Waist Trunk, Velvet Chamber & Rear Service Panel ----
    const waistCenterY = L.baseTopY + L.waistH * 0.5;
    const waistMesh = markNamedPart(makeMesh('clock_waist_trunk', makeRecessedPanel(L.waistW, L.waistH, L.waistD, 0.046 * S, L.waistD * 0.72, 0.010 * S, { upAxis: '+z' }), matWood));
    waistMesh.position.set(0, waistCenterY, 0);
    animGroup.add(waistMesh);

    const velvetBack = makeMesh('clock_chamber_velvet', makeRoundedBox(L.waistW - 0.105 * S, L.waistH - 0.105 * S, 0.014 * S, 0.004 * S, 1, 2.5), matVelvet);
    velvetBack.position.set(0, waistCenterY, -L.waistD * 0.5 + 0.080 * S);
    animGroup.add(velvetBack);

    const pilGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.035 * S], [0.018 * S, 0.055 * S],
        [0.021 * S, L.waistH * 0.5], [0.018 * S, L.waistH - 0.055 * S],
        [0.026 * S, L.waistH - 0.035 * S], [0.026 * S, L.waistH], [0, L.waistH]
    ], 10);
    const colRingGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0, 0.022 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.waistW * 0.5 - 0.006 * S);
        const pz = L.waistD * 0.5 - 0.012 * S;
        const pil = makeMesh(`clock_waist_pilaster_${tag}`, pilGeo, matWoodDark);
        pil.position.set(px, L.baseTopY, pz);
        const ringBot = makeMesh(`clock_waist_ring_bot_${tag}`, colRingGeo, matBrass);
        ringBot.position.set(px, L.baseTopY + 0.030 * S, pz);
        const ringTop = makeMesh(`clock_waist_ring_top_${tag}`, colRingGeo, matBrass);
        ringTop.position.set(px, L.waistTopY - 0.052 * S, pz);
        animGroup.add(pil, ringBot, ringTop);
    }
    pilGeo.dispose();
    colRingGeo.dispose();

    const rearPanel = markNamedPart(makeMesh('clock_rear_service_panel', makeRecessedPanel(L.waistW * 0.78, L.waistH * 0.78, 0.022 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, waistCenterY - 0.02 * S, -L.waistD * 0.5 - 0.008 * S);
    const rearLock = makeMesh('clock_rear_keyhole', makeRoundedBox(0.032 * S, 0.055 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
    rearLock.position.set(0, waistCenterY + 0.04 * S, -L.waistD * 0.5 - 0.018 * S);
    animGroup.add(rearPanel, rearLock);
    for (let i = 0; i < 3; i++) {
        const vent = makeMesh(`clock_rear_louver_${i + 1}`, makeRoundedBox(L.waistW * 0.56, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        vent.position.set(0, L.waistTopY - 0.075 * S - i * 0.032 * S, -L.waistD * 0.5 - 0.008 * S);
        animGroup.add(vent);
    }

    // ---- 3. Interior Horology: Chime Rods, Brass Weights & Swinging Pendulum ----
    const chamberTopY = L.waistTopY - 0.042 * S;
    for (let i = 0; i < 4; i++) {
        const cx = (-1.5 + i) * 0.036 * S;
        const rodLen = L.waistH * (0.58 + i * 0.06);
        makeStrutBetween(`clock_chime_rod_${i + 1}`, [cx, chamberTopY, -L.waistD * 0.5 + 0.098 * S], [cx, chamberTopY - rodLen, -L.waistD * 0.5 + 0.098 * S], 0.0055 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    const weightGeo = makeLatheProfile([
        [0, 0], [L.rWeight * 0.85, 0], [L.rWeight, 0.016 * S],
        [L.rWeight, 0.165 * S], [L.rWeight * 0.72, 0.180 * S], [0, 0.185 * S]
    ], 12);
    const weightSpecs = [
        { tag: 'l', x: -0.092 * S, y: L.baseTopY + L.waistH * 0.34, z: -0.014 * S },
        { tag: 'c', x: 0.0, y: L.baseTopY + L.waistH * 0.48, z: -0.028 * S },
        { tag: 'r', x: 0.092 * S, y: L.baseTopY + L.waistH * 0.26, z: -0.014 * S }
    ];
    for (const w of weightSpecs) {
        const wt = markNamedPart(makeMesh(`clock_weight_${w.tag}`, weightGeo, matBrass));
        wt.position.set(w.x, w.y, w.z);
        animGroup.add(wt);
        makeStrutBetween(`clock_chain_${w.tag}`, [w.x, chamberTopY + 0.01 * S, w.z], [w.x, w.y + 0.175 * S, w.z], 0.004 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    }
    weightGeo.dispose();

    const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, chamberTopY - 0.006 * S, 0.022 * S], {
        role: 'pendulum_swing', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-18, 18] }, idleMotion: { swayAmpDeg: 10, swayHz: 0.5 }
    }));
    const pendOff = makeOffsetGroup(pendulumPivot, 'pendulum_rest_offset', { rot: [0, 0, 0.11] });
    for (const dx of [-0.016 * S, 0, 0.016 * S]) {
        const tag = dx < 0 ? 'r' : dx > 0 ? 'l' : 'c';
        makeStrutBetween(`clock_pendulum_rod_${tag}`, [dx, 0.01 * S, 0], [dx, -L.pendulumLen, 0], 0.0042 * S, matBrass, { parent: pendOff, embed: 0.008 * S });
    }
    const lyreBridge = makeMesh('clock_pendulum_lyre_bridge', makeRoundedBox(0.056 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.5), matBrass);
    lyreBridge.position.set(0, -L.pendulumLen * 0.72, 0);
    pendOff.add(lyreBridge);

    const bobGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rBob * 0.55, -0.015 * S], [L.rBob, -0.004 * S],
        [L.rBob, 0.004 * S], [L.rBob * 0.55, 0.015 * S], [0, 0.018 * S]
    ], 16);
    const bobMesh = markNamedPart(makeMesh('clock_pendulum_bob', bobGeo, matBrass));
    bobMesh.rotation.x = Math.PI * 0.5;
    bobMesh.position.set(0, -L.pendulumLen - L.rBob * 0.35, 0);
    const bobMedallion = makeMesh('clock_pendulum_medallion', new THREE.CylinderGeometry(L.rBob * 0.42, L.rBob * 0.42, 0.012 * S, 12), matBrass);
    bobMedallion.rotation.x = Math.PI * 0.5;
    bobMedallion.position.set(0, -L.pendulumLen - L.rBob * 0.35, 0.014 * S);
    pendOff.add(bobMesh, bobMedallion);
    bobGeo.dispose();

    // ---- 4. Articulated Glazed Waist Door (Hinged at -X, swings outward -Y) ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, waistCenterY, L.waistD * 0.5 + 0.014 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * (Math.PI * 0.52), 0] });

    const stileW = 0.042 * S;
    const railH = 0.046 * S;
    const innerDoorW = L.doorW - stileW * 2;
    const innerDoorH = L.doorH - railH * 2;

    const stileL = makeMesh('clock_door_stile_hinge', bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.006 * S, 2, 2.5)), matWood);
    stileL.position.set(stileW * 0.5, 0, 0);
    const stileR = makeMesh('clock_door_stile_latch', bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.006 * S, 2, 2.5)), matWood);
    stileR.position.set(L.doorW - stileW * 0.5, 0, 0);
    const railTop = makeMesh('clock_door_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(innerDoorW + 0.012 * S, railH, L.doorThick - 0.004 * S, 0.005 * S, 1, 2.5)), matWood);
    railTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - railH * 0.5, 0);
    const railBot = makeMesh('clock_door_rail_bot', bakeConvexEdgeHighlight(makeRoundedBox(innerDoorW + 0.012 * S, railH, L.doorThick - 0.004 * S, 0.005 * S, 1, 2.5)), matWood);
    railBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + railH * 0.5, 0);

    const doorGlass = markNamedPart(makeMesh('clock_door_glass', new THREE.BoxGeometry(innerDoorW + 0.008 * S, innerDoorH + 0.008 * S, 0.006 * S), matGlass, false));
    doorGlass.position.set(L.doorW * 0.5, 0, 0);

    const doorKnob = makeMesh('clock_door_knob', makeLatheProfile([[0, 0], [0.009 * S, 0], [0.008 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0.013 * S, 0.032 * S], [0, 0.034 * S]], 10), matBrass);
    doorKnob.rotation.x = Math.PI * 0.5;
    doorKnob.position.set(L.doorW - stileW * 0.5, 0.02 * S, L.doorThick * 0.5);
    const doorEscutcheon = makeMesh('clock_door_escutcheon', makeRoundedBox(0.022 * S, 0.056 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBrass);
    doorEscutcheon.position.set(L.doorW - stileW * 0.5, 0.02 * S, L.doorThick * 0.5 + 0.002 * S);

    doorOff.add(stileL, stileR, railTop, railBot, doorGlass, doorKnob, doorEscutcheon);

    const hingeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 8);
    for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
        const tag = hy > 0 ? 'top' : 'bot';
        const hinge = makeMesh(`clock_door_hinge_${tag}`, hingeGeo, matBrass);
        hinge.position.set(0, hy, 0.004 * S);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    // ---- 5. Sculpted Hood / Bonnet, Colonnettes, Dial & Articulated Hands ----
    const throatMesh = makeMesh('clock_hood_throat', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW - 0.02 * S, L.throatH, L.hoodD - 0.02 * S, 0.010 * S, 2, L.smooth)), matWoodDark);
    throatMesh.position.set(0, L.waistTopY + L.throatH * 0.5 - 0.006 * S, 0);
    animGroup.add(throatMesh);

    const hoodCenterY = L.hoodBotY + L.hoodH * 0.5;
    const hoodMesh = markNamedPart(makeMesh('clock_hood_case', makeRecessedPanel(L.hoodW, L.hoodH, L.hoodD, 0.046 * S, 0.058 * S, 0.012 * S, { upAxis: '+z' }), matWood));
    hoodMesh.position.set(0, hoodCenterY, 0);
    animGroup.add(hoodMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fret = makeMesh(`clock_hood_side_fret_${tag}`, makeRecessedPanel(0.024 * S, L.hoodH * 0.58, L.hoodD * 0.56, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        fret.position.set(sgn * (L.hoodW * 0.5 + 0.004 * S), hoodCenterY, -0.01 * S);
        animGroup.add(fret);
    }

    const hoodColGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.026 * S, 0.032 * S], [0.018 * S, 0.052 * S],
        [0.022 * S, L.hoodH * 0.5], [0.018 * S, L.hoodH - 0.052 * S],
        [0.026 * S, L.hoodH - 0.032 * S], [0.028 * S, L.hoodH], [0, L.hoodH]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = makeMesh(`clock_hood_column_${tag}`, hoodColGeo, matWoodDark);
        col.position.set(sgn * (L.hoodW * 0.5 - 0.014 * S), L.hoodBotY, L.hoodD * 0.5 - 0.008 * S);
        const cap = makeMesh(`clock_hood_cap_${tag}`, new THREE.CylinderGeometry(0.029 * S, 0.029 * S, 0.018 * S, 10), matBrass);
        cap.position.set(sgn * (L.hoodW * 0.5 - 0.014 * S), L.hoodTopY - 0.028 * S, L.hoodD * 0.5 - 0.008 * S);
        animGroup.add(col, cap);
    }
    hoodColGeo.dispose();

    const dialZ = L.hoodD * 0.5 - 0.044 * S;
    const bezelGeo = makeLatheProfile([
        [L.rDial * 0.94, 0], [L.rDial * 1.12, 0], [L.rDial * 1.14, 0.016 * S],
        [L.rDial * 1.04, 0.032 * S], [L.rDial * 0.96, 0.030 * S], [L.rDial * 0.94, 0.012 * S]
    ], 24);
    const dialBezel = markNamedPart(makeMesh('clock_dial_bezel', bezelGeo, matBrass));
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(0, hoodCenterY, dialZ);
    animGroup.add(dialBezel);
    bezelGeo.dispose();

    const glowRing = makeMesh('clock_dial_backlight_ring', new THREE.TorusGeometry(L.rDial * 0.99, 0.007 * S, 8, 24), matGlow, false);
    glowRing.position.set(0, hoodCenterY, dialZ + 0.018 * S);
    animGroup.add(glowRing);

    const dialDisc = markNamedPart(makeMesh('clock_dial_disc', new THREE.CylinderGeometry(L.rDial, L.rDial, 0.014 * S, 24), matBrass));
    dialDisc.rotation.x = Math.PI * 0.5;
    dialDisc.position.set(0, hoodCenterY, dialZ + 0.004 * S);
    animGroup.add(dialDisc);

    mountSurfaceDecal('clock_dial_face', dialDisc, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const handZ = dialZ + 0.020 * S;
    const hourPivot = markNamedPart(mountPivotAtLocal('clock_hour_pivot', animGroup, [0, hoodCenterY, handZ], {
        role: 'clock_hand_hour', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -0.0014, spinAxis: 'z' }
    }));
    const hourOff = makeOffsetGroup(hourPivot, 'clock_hour_offset', { rot: [0, 0, 0.92] });
    const hourHand = makeMesh('clock_hand_hour', makeRoundedBox(0.014 * S, L.rDial * 0.54, 0.006 * S, 0.003 * S, 1, 2.4), matIron);
    hourHand.position.set(0, L.rDial * 0.22, 0);
    hourOff.add(hourHand);

    const minutePivot = markNamedPart(mountPivotAtLocal('clock_minute_pivot', animGroup, [0, hoodCenterY, handZ + 0.008 * S], {
        role: 'clock_hand_minute', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -0.0167, spinAxis: 'z' }
    }));
    const minuteOff = makeOffsetGroup(minutePivot, 'clock_minute_offset', { rot: [0, 0, -1.04] });
    const minuteHand = makeMesh('clock_hand_minute', makeRoundedBox(0.010 * S, L.rDial * 0.78, 0.005 * S, 0.002 * S, 1, 2.4), matIron);
    minuteHand.position.set(0, L.rDial * 0.34, 0);
    minuteOff.add(minuteHand);

    const arborCap = makeMesh('clock_hand_arbor_cap', new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.014 * S, 10), matBrass);
    arborCap.rotation.x = Math.PI * 0.5;
    arborCap.position.set(0, hoodCenterY, handZ + 0.012 * S);
    const dialGlass = makeMesh('clock_dial_glass', new THREE.CylinderGeometry(L.rDial * 0.98, L.rDial * 0.98, 0.006 * S, 20), matGlass, false);
    dialGlass.rotation.x = Math.PI * 0.5;
    dialGlass.position.set(0, hoodCenterY, dialZ + 0.036 * S);
    animGroup.add(arborCap, dialGlass);

    // ---- 6. Cornice & Structural Crown Pediment (crownStyle) ----
    const corniceY = L.hoodTopY + L.corniceH * 0.5 - 0.006 * S;
    const corniceMesh = markNamedPart(makeMesh('clock_hood_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.056 * S, L.corniceH, L.hoodD + 0.044 * S, 0.012 * S, 2, L.smooth)), matWoodDark));
    corniceMesh.position.set(0, corniceY, 0);
    animGroup.add(corniceMesh);

    const crownBaseY = L.hoodTopY + L.corniceH - 0.012 * S;
    const finialGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.022 * S, 0.020 * S], [0.012 * S, 0.036 * S],
        [0.028 * S, 0.072 * S], [0.024 * S, 0.105 * S], [0.010 * S, 0.128 * S],
        [0.014 * S, 0.145 * S], [0, 0.168 * S]
    ], 12);

    if (crownStyle === 'swan_neck') {
        const scrollPts = [
            [0.042 * S, 0], [0.245 * S, 0], [0.238 * S, 0.055 * S],
            [0.175 * S, 0.115 * S], [0.105 * S, 0.155 * S], [0.058 * S, 0.142 * S],
            [0.052 * S, 0.102 * S], [0.088 * S, 0.092 * S], [0.105 * S, 0.112 * S],
            [0.150 * S, 0.072 * S], [0.042 * S, 0.032 * S]
        ];
        const scrollGeoL = makeBeveledExtrude(scrollPts, 0.046 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 });
        const scrollL = markNamedPart(makeMesh('clock_crown_scroll_l', scrollGeoL, matWood));
        scrollL.position.set(0, crownBaseY, L.hoodD * 0.5 - 0.035 * S);
        const scrollPtsR = scrollPts.map(([px, py]) => [-px, py]).reverse();
        const scrollGeoR = makeBeveledExtrude(scrollPtsR, 0.046 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 });
        const scrollR = markNamedPart(makeMesh('clock_crown_scroll_r', scrollGeoR, matWood));
        scrollR.position.set(0, crownBaseY, L.hoodD * 0.5 - 0.035 * S);
        animGroup.add(scrollL, scrollR);
        scrollGeoL.dispose();
        scrollGeoR.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ros = makeMesh(`clock_crown_rosette_${tag}`, new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.016 * S, 12), matBrass);
            ros.rotation.x = Math.PI * 0.5;
            ros.position.set(sgn * 0.076 * S, crownBaseY + 0.116 * S, L.hoodD * 0.5 - 0.008 * S);
            const sideFin = makeMesh(`clock_finial_side_${tag}`, finialGeo, matBrass);
            sideFin.scale.setScalar(0.68);
            sideFin.position.set(sgn * (L.hoodW * 0.5 - 0.015 * S), crownBaseY, L.hoodD * 0.5 - 0.015 * S);
            animGroup.add(ros, sideFin);
        }

        const centerPed = makeMesh('clock_crown_center_plinth', makeRoundedBox(0.074 * S, 0.068 * S, 0.074 * S, 0.008 * S, 1, 2.5), matWoodDark);
        centerPed.position.set(0, crownBaseY + 0.030 * S, L.hoodD * 0.5 - 0.045 * S);
        const centerFinial = markNamedPart(makeMesh('clock_finial_center', finialGeo, matBrass));
        centerFinial.position.set(0, crownBaseY + 0.058 * S, L.hoodD * 0.5 - 0.045 * S);
        animGroup.add(centerPed, centerFinial);
    } else if (crownStyle === 'flat_dentil') {
        const capSlab = markNamedPart(makeMesh('clock_crown_flat_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.018 * S, 0.058 * S, L.hoodD + 0.012 * S, 0.012 * S, 2, L.smooth)), matWood));
        capSlab.position.set(0, crownBaseY + 0.024 * S, 0);
        const crestBar = makeMesh('clock_crown_brass_crest', makeRoundedBox(L.hoodW * 0.62, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        crestBar.position.set(0, crownBaseY + 0.060 * S, L.hoodD * 0.5 - 0.025 * S);
        animGroup.add(capSlab, crestBar);
        for (let i = -3; i <= 3; i++) {
            const dentil = makeMesh(`clock_dentil_${i + 4}`, makeRoundedBox(0.026 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.5), matBrass);
            dentil.position.set(i * 0.062 * S, L.hoodTopY - 0.006 * S, L.hoodD * 0.5 + 0.014 * S);
            animGroup.add(dentil);
        }
    } else {
        const gablePts = [
            [-L.hoodW * 0.48, 0], [L.hoodW * 0.48, 0], [L.hoodW * 0.36, 0.095 * S],
            [0.065 * S, 0.195 * S], [-0.065 * S, 0.195 * S], [-L.hoodW * 0.36, 0.095 * S]
        ];
        const gableGeo = makeBeveledExtrude(gablePts, L.hoodD * 0.72, 0.010 * S, { axis: 'z', bevelSegments: 2 });
        const gable = markNamedPart(makeMesh('clock_crown_gothic_gable', gableGeo, matWood));
        gable.position.set(0, crownBaseY, -0.01 * S);
        const spireFin = markNamedPart(makeMesh('clock_finial_spire_center', finialGeo, matBrass));
        spireFin.scale.set(1.05, 1.25, 1.05);
        spireFin.position.set(0, crownBaseY + 0.185 * S, 0);
        const spireOrb = makeMesh('clock_spire_lunar_orb', new THREE.SphereGeometry(0.024 * S, 12, 10), matGlow, false);
        spireOrb.position.set(0, crownBaseY + 0.115 * S, L.hoodD * 0.36 + 0.014 * S);
        animGroup.add(gable, spireFin, spireOrb);
        gableGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const turret = makeMesh(`clock_spire_turret_${tag}`, finialGeo, matBrass);
            turret.scale.set(0.85, 1.05, 0.85);
            turret.position.set(sgn * (L.hoodW * 0.5 - 0.012 * S), crownBaseY, L.hoodD * 0.5 - 0.016 * S);
            animGroup.add(turret);
        }
    }
    finialGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('interior_socket', animGroup, [0, L.baseTopY + 0.050 * S, 0.01 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.hoodTopY + L.corniceH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthMesh, pedMesh, waistMesh, hoodMesh, corniceMesh], { name: 'col_clock_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOff, { name: 'col_clock_door', type: 'box', parentNode: doorOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}