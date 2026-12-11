// Asset: stylized_pill_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi prescription pill bottle with child-resistant ribbed cap,
// translucent tinted polymer shell, opaque glossy internal capsules, wrap-around Rx decals, and optional spilled pills.

export const meta = {
    id: 'stylized_pill_bottle',
    name: 'Stylized Pill Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medicine'],
    sceneTags: ['pill_bottle', 'medicine', 'pharmacy', 'health', 'consumable', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_rx', options: ['amber_rx', 'clinical_blue', 'vital_green', 'crimson_med'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.70, min: 0.35, max: 0.90, step: 0.05 },
        bottleHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasSpilledPills: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Rx Bottle', values: { colorway: 'amber_rx', accentColor: '', fillRatio: 0.70, bottleHeight: 1.0, hasSpilledPills: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Med Vial', values: { colorway: 'clinical_blue', accentColor: '', fillRatio: 0.40, bottleHeight: 0.85, hasSpilledPills: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Family Vitamin Jar', values: { colorway: 'vital_green', accentColor: '', fillRatio: 0.90, bottleHeight: 1.20, hasSpilledPills: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bio-Luminescent Meds', values: { colorway: 'clinical_blue', accentColor: '#00E5FF', fillRatio: 0.75, bottleHeight: 1.05, hasSpilledPills: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Crimson Stim', values: { colorway: 'crimson_med', accentColor: '#FF3B6B', fillRatio: 0.60, bottleHeight: 1.15, hasSpilledPills: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['first_aid_medkit', 'stylized_syringe_pickup', 'bandage_roll_pack', 'pharmacy_counter_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_rx', 'clinical_blue', 'vital_green', 'crimson_med'], 'amber_rx');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.70);
    const bottleHeight = clamp(options.bottleHeight, 0.85, 1.25, 1.0);
    const hasSpilledPills = options.hasSpilledPills !== undefined ? Boolean(options.hasSpilledPills) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, bottleHeight, hasSpilledPills, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        amber_rx: { glass: '#D97B24', pill: '#E0483E', cap: '#F4F1EA', label: '#FAF6EC', accent: '#E0483E', ring: '#C9D2DC' },
        clinical_blue: { glass: '#3B9AD9', pill: '#2F6FD6', cap: '#F2F6FA', label: '#F6FAFD', accent: '#2F6FD6', ring: '#B8C4D0' },
        vital_green: { glass: '#38A169', pill: '#2E8B57', cap: '#F3F7F2', label: '#F7FAF5', accent: '#3B8C5A', ring: '#C4CFD8' },
        crimson_med: { glass: '#C93B4B', pill: '#E53E51', cap: '#F5F0EE', label: '#FBF6F4', accent: '#FF3B6B', ring: '#B8C4D0' }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_rx;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        rBody: 0.108 * S,
        rInner: 0.094 * S,
        bodyH: 0.255 * bottleHeight * S,
        shoulderH: 0.036 * S,
        neckH: 0.038 * S,
        rNeck: 0.082 * S,
        capH: 0.072 * S,
        rCap: 0.104 * S,
        rPill: 0.017 * S,
        pillHalfLen: 0.025 * S,
        rTablet: 0.022 * S,
        tabletH: 0.011 * S,
        labelBotY: 0.036 * S,
        labelTopY: (0.255 * bottleHeight - 0.028) * S,
        totalH: (0.255 * bottleHeight + 0.036 + 0.038 + 0.072) * S
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.08,
        transparent: true,
        opacity: 0.44,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLabel = makeMat('mat_rx_label', 'primary_surface', {
        color: pal.label,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth',
        aoMode: 'warm'
    });
    const matCap = makeMat('mat_safety_cap', 'secondary_trim', {
        color: pal.cap,
        roughness: 0.44,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_foil_ring', 'metal_hardware', {
        color: pal.ring,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPillColor = makeMat('mat_pill_accent', 'cloth_accent', {
        color: accentHex,
        roughness: 0.14,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matPillWhite = makeMat('mat_pill_white', 'organic_skin', {
        color: '#FFF8EE',
        roughness: 0.20,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matEmissive = makeMat('mat_rx_glow', 'emissive_core', {
        color: accentHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('decal_rx_front_mat', (ctx, w, h) => {
        ctx.fillStyle = pal.label;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillRect(0, h * 0.88, w, h * 0.12);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.095)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RX PHARMACY', w * 0.08, h * 0.095, w * 0.64);

        const cx = w * 0.84, cy = h * 0.092, arm = h * 0.048, th = h * 0.018;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(cx - th * 0.5, cy - arm, th, arm * 2);
        ctx.fillRect(cx - arm, cy - th * 0.5, arm * 2, th);

        ctx.fillStyle = '#242B35';
        ctx.font = `bold ${Math.round(h * 0.22)}px serif`;
        ctx.fillText('Rx', w * 0.08, h * 0.36, w * 0.28);

        ctx.fillStyle = '#3A4452';
        ctx.font = `bold ${Math.round(h * 0.075)}px sans-serif`;
        ctx.fillText('VITAL CAPSULES', w * 0.36, h * 0.31, w * 0.56);
        ctx.font = `${Math.round(h * 0.056)}px sans-serif`;
        ctx.fillStyle = '#5B6675';
        ctx.fillText('500 MG  •  TAKE 1 DAILY', w * 0.36, h * 0.41, w * 0.56);

        ctx.fillStyle = '#D5DCE4';
        ctx.fillRect(w * 0.08, h * 0.52, w * 0.84, h * 0.012);

        ctx.fillStyle = '#4A5568';
        ctx.fillRect(w * 0.08, h * 0.59, w * 0.52, h * 0.028);
        ctx.fillRect(w * 0.08, h * 0.66, w * 0.72, h * 0.024);
        ctx.fillRect(w * 0.08, h * 0.73, w * 0.44, h * 0.024);

        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.72, h * 0.58, w * 0.20, h * 0.18);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.07)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('+HP', w * 0.82, h * 0.675, w * 0.18);
    }, { width: 512, height: 384, roughness: 0.82, metalness: 0.0 });

    const matBackDecal = makeCanvasDecal('decal_rx_back_mat', (ctx, w, h) => {
        ctx.fillStyle = pal.label;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#333C48';
        ctx.fillRect(0, 0, w, h * 0.15);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.072)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('DOSAGE & SAFETY', w * 0.08, h * 0.078, w * 0.84);

        ctx.fillStyle = '#E8A838';
        ctx.fillRect(w * 0.08, h * 0.22, w * 0.84, h * 0.14);
        ctx.fillStyle = '#1E242B';
        ctx.font = `bold ${Math.round(h * 0.062)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('KEEP OUT OF REACH OF MOBS', w * 0.50, h * 0.292, w * 0.80);

        ctx.fillStyle = '#525E6E';
        for (let r = 0; r < 3; r++) {
            ctx.fillRect(w * 0.08, h * (0.43 + r * 0.07), w * (0.76 - r * 0.10), h * 0.024);
        }

        ctx.fillStyle = '#1E242B';
        let bx = w * 0.12;
        const barWidths = [6, 3, 9, 4, 6, 3, 10, 4, 5, 8, 3, 6, 4, 9, 3, 6, 8, 4, 5, 7];
        for (let i = 0; i < barWidths.length; i++) {
            const bw = barWidths[i] * (w / 256);
            if (bx + bw < w * 0.88) ctx.fillRect(bx, h * 0.69, bw, h * 0.20);
            bx += bw + 4.5 * (w / 256);
        }
    }, { width: 512, height: 384, roughness: 0.84, metalness: 0.0 });

    const matCapTopDecal = makeCanvasDecal('decal_cap_top_mat', (ctx, w, h) => {
        ctx.fillStyle = pal.cap;
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = '#9AA5B4';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, -Math.PI * 0.72, Math.PI * 0.18);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, Math.PI * 0.28, Math.PI * 1.18);
        ctx.stroke();

        ctx.fillStyle = '#7F8C9B';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PUSH', cx, cy - h * 0.075, w * 0.44);
        ctx.fillText('TURN', cx, cy + h * 0.075, w * 0.44);
    }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_rx;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_safety_cap) matByName.mat_safety_cap.color.set(p.cap);
        if (matByName.mat_rx_label) matByName.mat_rx_label.color.set(p.label);
        if (matByName.mat_foil_ring) matByName.mat_foil_ring.color.set(p.ring);
        if (matByName.mat_pill_accent) matByName.mat_pill_accent.color.set(acc);
        if (matByName.mat_rx_glow) {
            matByName.mat_rx_glow.color.set(acc);
            setDayEmissive(matByName.mat_rx_glow, acc, 0.22);
            setNightEmissive(matByName.mat_rx_glow, acc, 1.35);
        }
    });

    const shoulderY = L.bodyH;
    const neckBaseY = L.bodyH + L.shoulderH;
    const neckTopY = neckBaseY + L.neckH;

    const bottleGeo = makeLatheProfile([
        [0, 0],
        [L.rBody * 0.84, 0],
        [L.rBody * 0.96, 0.008 * S],
        [L.rBody, 0.024 * S],
        [L.rBody, shoulderY - 0.010 * S],
        [L.rBody * 0.96, shoulderY + 0.006 * S],
        [L.rNeck * 1.06, neckBaseY - 0.004 * S],
        [L.rNeck, neckBaseY],
        [L.rNeck, neckTopY - 0.004 * S],
        [L.rNeck * 0.90, neckTopY],
        [0, neckTopY]
    ], 24);
    const bottleMesh = markNamedPart(makeMesh('bottle_outer_shell', bottleGeo, matGlass, false));
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const innerBaseGeo = makeLatheProfile([
        [0, 0.010 * S],
        [L.rInner * 0.92, 0.010 * S],
        [L.rInner, 0.018 * S],
        [0, 0.018 * S]
    ], 18);
    animGroup.add(makeMesh('bottle_inner_base', innerBaseGeo, matPillWhite, false));
    innerBaseGeo.dispose();

    const rLabelIn = L.rBody + 0.002 * S;
    const rLabelOut = L.rBody + 0.006 * S;
    const labelGeo = makeLatheProfile([
        [rLabelIn, L.labelBotY],
        [rLabelOut, L.labelBotY + 0.003 * S],
        [rLabelOut, L.labelTopY - 0.003 * S],
        [rLabelIn, L.labelTopY]
    ], 24);
    const labelMesh = markNamedPart(makeMesh('bottle_label_band', labelGeo, matLabel));
    animGroup.add(labelMesh);
    labelGeo.dispose();

    const labelH = L.labelTopY - L.labelBotY;
    const decalW = Math.min(L.rBody * 1.38, labelH * 1.28);
    const decalH = labelH * 0.86;
    mountSurfaceDecal('decal_rx_front', labelMesh, matFrontDecal, [decalW, decalH], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        conformSegX: 10,
        conformSegY: 2,
        parent: animGroup
    });
    mountSurfaceDecal('decal_rx_back', labelMesh, matBackDecal, [decalW, decalH], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        conformSegX: 10,
        conformSegY: 2,
        parent: animGroup
    });

    const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, neckBaseY + 0.002 * S],
        [L.rNeck * 1.15, neckBaseY + 0.005 * S],
        [L.rNeck * 1.15, neckBaseY + 0.019 * S],
        [L.rNeck * 0.96, neckBaseY + 0.022 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('bottle_neck_ring', neckRingGeo, matMetal)));
    neckRingGeo.dispose();

    const glowBandGeo = makeLatheProfile([
        [L.rNeck * 1.00, neckBaseY + 0.022 * S],
        [L.rNeck * 1.12, neckBaseY + 0.024 * S],
        [L.rNeck * 1.12, neckBaseY + 0.032 * S],
        [L.rNeck * 1.00, neckBaseY + 0.034 * S]
    ], 20);
    animGroup.add(makeMesh('bottle_status_ring', glowBandGeo, matEmissive, false));
    glowBandGeo.dispose();

    const capBaseY = neckTopY - 0.012 * S;
    const capTopY = capBaseY + L.capH;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capBaseY],
        [L.rCap * 0.98, capBaseY],
        [L.rCap * 1.04, capBaseY + 0.008 * S],
        [L.rCap * 1.04, capBaseY + 0.018 * S],
        [L.rCap, capBaseY + 0.022 * S],
        [L.rCap, capTopY - 0.010 * S],
        [L.rCap * 0.92, capTopY],
        [L.rCap * 0.78, capTopY],
        [L.rCap * 0.74, capTopY - 0.007 * S],
        [0, capTopY - 0.007 * S]
    ], 24));
    const capMesh = markNamedPart(makeMesh('cap_main_body', capGeo, matCap));
    animGroup.add(capMesh);
    capGeo.dispose();

    const capCrownGeo = makeLatheProfile([
        [0, capTopY - 0.008 * S],
        [L.rCap * 0.73, capTopY - 0.008 * S],
        [L.rCap * 0.70, capTopY - 0.001 * S],
        [0, capTopY - 0.001 * S]
    ], 20);
    const capCrownMesh = makeMesh('cap_top_crown', capCrownGeo, matCap);
    animGroup.add(capCrownMesh);
    capCrownGeo.dispose();

    const capDecalDiam = L.rCap * 1.32;
    mountSurfaceDecal('decal_cap_top', capCrownMesh, matCapTopDecal, [capDecalDiam, capDecalDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    const ribCount = 14;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.capH * 0.62, 0.014 * S, 0.003 * S, 1, 2.3));
    for (let i = 0; i < ribCount; i++) {
        const a = (i / ribCount) * Math.PI * 2;
        const rib = makeMesh(`cap_grip_rib_${i + 1}`, ribGeo, matCap);
        rib.position.set(Math.sin(a) * (L.rCap + 0.001 * S), capBaseY + L.capH * 0.56, Math.cos(a) * (L.rCap + 0.001 * S));
        rib.rotation.y = a;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const capTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4));
    const capTab = makeMesh('cap_safety_tab', capTabGeo, matEmissive);
    capTab.position.set(0, capBaseY + 0.012 * S, L.rCap + 0.008 * S);
    animGroup.add(capTab);
    capTabGeo.dispose();

    const buildCapsuleHalfGeo = (isTop) => {
        const sgn = isTop ? 1 : -1;
        const r = L.rPill * (isTop ? 1.03 : 0.98);
        const h = L.pillHalfLen;
        return makeLatheProfile([
            [0, 0],
            [r, 0],
            [r, sgn * h * 0.58],
            [r * 0.86, sgn * h * 0.82],
            [r * 0.52, sgn * h * 0.96],
            [0, sgn * h]
        ], 10);
    };
    const capHalfTopGeo = buildCapsuleHalfGeo(true);
    const capHalfBotGeo = buildCapsuleHalfGeo(false);

    const addCapsule = (name, x, y, z, rx, ry, rz, useGlow = false) => {
        const mTop = makeMesh(`${name}_top`, capHalfTopGeo, useGlow ? matEmissive : matPillColor, false);
        const mBot = makeMesh(`${name}_bot`, capHalfBotGeo, matPillWhite, false);
        mTop.position.set(x, y, z);
        mTop.rotation.set(rx, ry, rz);
        mBot.position.set(x, y, z);
        mBot.rotation.set(rx, ry, rz);
        animGroup.add(mTop);
        animGroup.add(mBot);
    };

    const usableH = Math.max(0.05 * S, (L.bodyH - 0.042 * S) * fillRatio);
    const layerStep = L.rPill * 2.15;
    const layerCount = Math.max(2, Math.min(5, Math.round(usableH / layerStep)));
    const maxPillOrbitR = Math.max(0.015 * S, L.rInner - L.pillHalfLen - 0.008 * S);

    let pillIdx = 0;
    for (let ly = 0; ly < layerCount; ly++) {
        const yBase = 0.024 * S + L.rPill + (ly / Math.max(1, layerCount - 1)) * Math.max(0.01 * S, usableH - L.rPill * 1.4);
        const perRing = ly % 2 === 0 ? 4 : 3;
        for (let k = 0; k < perRing; k++) {
            pillIdx++;
            const ang = (k / perRing) * Math.PI * 2 + ly * 0.85 + (rand() - 0.5) * 0.25;
            const rad = maxPillOrbitR * (0.42 + rand() * 0.52);
            const px = Math.cos(ang) * rad;
            const pz = Math.sin(ang) * rad;
            const py = Math.min(L.bodyH - 0.022 * S, yBase + (rand() - 0.5) * 0.006 * S);
            const rx = Math.PI * 0.5 + (rand() - 0.5) * 0.65;
            const ry = rand() * Math.PI * 2;
            const rz = (rand() - 0.5) * 0.65;
            addCapsule(`inner_pill_${pillIdx}`, px, py, pz, rx, ry, rz, nightMode && pillIdx % 4 === 0);
        }
    }

    if (hasSpilledPills) {
        const spillY = L.rPill * 1.03;
        addCapsule('spilled_pill_1', L.rBody + 0.042 * S, spillY, 0.052 * S, 0, 0.48, Math.PI * 0.5, false);
        addCapsule('spilled_pill_2', L.rBody + 0.056 * S, spillY, -0.014 * S, 0, -0.72, Math.PI * 0.5, nightMode);
        addCapsule('spilled_pill_3', -L.rBody - 0.038 * S, spillY, 0.062 * S, 0, 1.15, Math.PI * 0.5, false);

        const tabletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rTablet * 0.88, 0],
            [L.rTablet, L.tabletH * 0.28],
            [L.rTablet, L.tabletH * 0.72],
            [L.rTablet * 0.88, L.tabletH],
            [0, L.tabletH]
        ], 14));
        const scoreGeo = makeRoundedBox(L.rTablet * 1.42, 0.0024 * S, 0.0032 * S, 0.0008 * S, 1, 2.2);

        const tabletCoords = [
            [0.058 * S, L.rBody + 0.048 * S, 0.35],
            [-0.036 * S, L.rBody + 0.054 * S, -0.55]
        ];
        for (let t = 0; t < tabletCoords.length; t++) {
            const [tx, tz, tyaw] = tabletCoords[t];
            const tab = makeMesh(`spilled_tablet_${t + 1}`, tabletGeo, matPillWhite);
            tab.position.set(tx, 0, tz);
            animGroup.add(tab);

            const score = makeMesh(`spilled_tablet_score_${t + 1}`, scoreGeo, matCap);
            score.position.set(tx, L.tabletH + 0.0004 * S, tz);
            score.rotation.y = tyaw;
            animGroup.add(score);
        }
        tabletGeo.dispose();
        scoreGeo.dispose();
    }

    capHalfTopGeo.dispose();
    capHalfBotGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([bottleMesh, capMesh], { name: 'col_pill_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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