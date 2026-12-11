// Asset: pill_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'pill_jar',
    name: 'Stylized Pill Jar',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['pill', 'jar', 'medicine', 'pharmacy', 'health', 'consumable', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_rx', options: ['amber_rx', 'clinic_clear', 'cobalt_tonic', 'emerald_herbal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.35, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasSafetySealAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pharmacy Pill Jar', values: { colorway: 'amber_rx', accentColor: '', fillRatio: 0.72, bodyHeight: 1.0, hasSafetySealAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Pocket Vial', values: { colorway: 'clinic_clear', accentColor: '', fillRatio: 0.40, bodyHeight: 0.82, hasSafetySealAndTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Family Refill Jar', values: { colorway: 'cobalt_tonic', accentColor: '', fillRatio: 0.90, bodyHeight: 1.20, hasSafetySealAndTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Bio-Stim Night Dose', values: { colorway: 'emerald_herbal', accentColor: '#00E5FF', fillRatio: 0.75, bodyHeight: 1.05, hasSafetySealAndTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unsealed Apothecary Jar', values: { colorway: 'amber_rx', accentColor: '#FF3B6B', fillRatio: 0.60, bodyHeight: 0.90, hasSafetySealAndTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['first_aid_medkit', 'golden_elixir_flask', 'bandage_roll_pack', 'tonic_syrup_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_rx', 'clinic_clear', 'cobalt_tonic', 'emerald_herbal'], 'amber_rx');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.72);
    const bodyHeight = clamp(options.bodyHeight, 0.80, 1.25, 1.0);
    const hasSafetySealAndTag = options.hasSafetySealAndTag !== undefined ? Boolean(options.hasSafetySealAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, bodyHeight, hasSafetySealAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        amber_rx: { glass: '#D97B29', cap: '#F2F5F8', trim: '#D6DDE6', pillA: '#D93B48', pillB: '#FFF6E5', core: '#FF9E2C', metal: '#C4CDD6', labelAccent: '#C93B4B', tag: '#E5CFA8' },
        clinic_clear: { glass: '#D8F3FF', cap: '#3B9E8C', trim: '#287568', pillA: '#2F81F7', pillB: '#FFF6E5', core: '#00E5FF', metal: '#B8C4D0', labelAccent: '#2F81F7', tag: '#E8E3D5' },
        cobalt_tonic: { glass: '#2F6FD6', cap: '#F4ECE0', trim: '#D4C5AE', pillA: '#F09D2B', pillB: '#FFF6E5', core: '#FFD166', metal: '#D4A24C', labelAccent: '#2F6FD6', tag: '#DEC89F' },
        emerald_herbal: { glass: '#2E8B57', cap: '#8B5A32', trim: '#6E4726', pillA: '#56A846', pillB: '#FFF6E5', core: '#00E5FF', metal: '#D4A24C', labelAccent: '#2E6F40', tag: '#D9C096' }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_rx;
    const pillAHex = resolveHex(accentColor, pal.pillA);
    const coreHex = resolveHex(accentColor, pal.core);

    const bodyHVal = 0.24 * bodyHeight * S;
    const neckHVal = 0.044 * S;
    const capBotYVal = bodyHVal + neckHVal - 0.014 * S;
    const capHVal = 0.068 * S;
    const L = strictLayout({
        S,
        bodyH: bodyHVal,
        rBody: 0.108 * S,
        rFoot: 0.092 * S,
        bellyBotY: 0.032 * S,
        shoulderStartY: bodyHVal * 0.78,
        neckBotY: bodyHVal,
        neckH: neckHVal,
        rNeck: 0.072 * S,
        neckTopY: bodyHVal + neckHVal,
        capBotY: capBotYVal,
        capH: capHVal,
        capTopY: capBotYVal + capHVal,
        rCap: 0.096 * S,
        rCapCrown: 0.080 * S,
        rPill: 0.0125 * S,
        pillHalfLen: 0.022 * S,
        rTablet: 0.017 * S,
        tabletThick: 0.011 * S,
        hasSafetySealAndTag,
        totalH: capBotYVal + capHVal + 0.008 * S
    });

    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCap = makeMat('mat_cap_primary', 'primary_surface', {
        color: pal.cap,
        roughness: 0.44,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_cap_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.52,
        metalness: 0.06,
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_foil_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPillA = makeMat('mat_pill_body', 'organic_skin', {
        color: pillAHex,
        roughness: 0.18,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matPillB = makeMat('mat_pill_cap', 'cloth_accent', {
        color: pal.pillB,
        roughness: 0.24,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matPillCore = makeMat('mat_pill_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matTag = makeMat('mat_tag_paper', 'wood_natural', {
        color: pal.tag,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth',
        weathering: roleProfile.weatheringPreset
    });
    const matCord = makeMat('mat_tag_cord', 'cloth_accent', {
        color: '#8B6542',
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth'
    });

    const matRxLabel = makeCanvasDecal('mat_rx_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7EA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.labelAccent;
        ctx.fillRect(0, 0, w, h * 0.24);
        ctx.fillRect(0, h * 0.88, w, h * 0.12);
        ctx.fillStyle = '#FFF7EA';
        ctx.beginPath();
        ctx.roundRect(w * 0.06, h * 0.04, w * 0.12, h * 0.16, 8);
        ctx.fill();
        ctx.fillStyle = pal.labelAccent;
        ctx.fillRect(w * 0.105, h * 0.065, w * 0.03, h * 0.11);
        ctx.fillRect(w * 0.075, h * 0.105, w * 0.09, h * 0.03);
        ctx.fillStyle = '#FFF7EA';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('RX VITALITY', w * 0.22, h * 0.17, w * 0.72);
        ctx.fillStyle = '#2B313A';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('Rx 250mg', w * 0.07, h * 0.46, w * 0.86);
        ctx.fillStyle = '#525964';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('TAKE 1 CAPSULE DAILY', w * 0.07, h * 0.62, w * 0.86);
        ctx.fillStyle = '#7A828E';
        ctx.font = '22px monospace';
        ctx.fillText('LOT #OP3D-06  •  QTY 30', w * 0.07, h * 0.77, w * 0.86);
    }, { width: 512, height: 320, roughness: 0.76, metalness: 0.0 });

    const matBackLabel = makeCanvasDecal('mat_back_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7EA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9BFA9';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B313A';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('DOSAGE & STORAGE', w * 0.08, h * 0.20, w * 0.84);
        ctx.fillStyle = '#525964';
        ctx.font = '20px sans-serif';
        ctx.fillText('STORE IN COOL DRY PLACE', w * 0.08, h * 0.34, w * 0.84);
        ctx.fillText('KEEP CAP TIGHTLY SEALED', w * 0.08, h * 0.46, w * 0.84);
        ctx.fillStyle = '#24292F';
        const bars = [4, 2, 6, 2, 3, 5, 2, 4, 2, 6, 3, 2, 5, 3, 4, 2, 6, 2, 3, 4];
        let bx = w * 0.12;
        for (let i = 0; i < bars.length; i++) {
            const bw = bars[i] * 2.6;
            if (i % 2 === 0) ctx.fillRect(bx, h * 0.58, bw, h * 0.24);
            bx += bw + 4;
        }
        ctx.font = '18px monospace';
        ctx.fillText('8 901234 567890', w * 0.18, h * 0.91, w * 0.64);
    }, { width: 384, height: 256, roughness: 0.78, metalness: 0.0 });

    const matCapDecal = makeCanvasDecal('mat_cap_top_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#E6ECF2';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6B7685';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, -Math.PI * 0.72, Math.PI * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#6B7685';
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.16, cy + w * 0.34);
        ctx.lineTo(cx + w * 0.02, cy + w * 0.28);
        ctx.lineTo(cx + w * 0.11, cy + w * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PUSH DOWN', cx, cy - 8, w * 0.62);
        ctx.fillText('& TURN', cx, cy + 24, w * 0.54);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.04, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_rx;
        const pA = rHex(applied.accentColor, p.pillA);
        const cGlow = rHex(applied.accentColor, p.core);
        if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
        if (matByName.mat_cap_primary) matByName.mat_cap_primary.color.set(p.cap);
        if (matByName.mat_cap_trim) matByName.mat_cap_trim.color.set(p.trim);
        if (matByName.mat_foil_metal) matByName.mat_foil_metal.color.set(p.metal);
        if (matByName.mat_pill_body) matByName.mat_pill_body.color.set(pA);
        if (matByName.mat_tag_paper) matByName.mat_tag_paper.color.set(p.tag);
        if (matByName.mat_pill_core) {
            matByName.mat_pill_core.color.set(cGlow);
            setDayEmissive(matByName.mat_pill_core, cGlow, 0.18);
            setNightEmissive(matByName.mat_pill_core, cGlow, 1.35);
        }
    });

    const evalOuterR = (y) => {
        if (y <= L.bellyBotY) {
            const t = Math.max(0, y / L.bellyBotY);
            return L.rFoot + (L.rBody - L.rFoot) * Math.sin(t * Math.PI * 0.5);
        }
        if (y <= L.shoulderStartY) return L.rBody;
        if (y <= L.neckBotY) {
            const t = (y - L.shoulderStartY) / Math.max(0.001, L.neckBotY - L.shoulderStartY);
            const smooth = t * t * (3 - 2 * t);
            return L.rBody + (L.rNeck - L.rBody) * smooth;
        }
        return L.rNeck;
    };

    const glassProfile = [
        [0, 0.008 * S],
        [L.rFoot * 0.94, 0.008 * S],
        [L.rFoot, 0.015 * S],
        [L.rBody * 0.985, L.bellyBotY * 0.68],
        [L.rBody, L.bellyBotY],
        [L.rBody, L.shoulderStartY],
        [L.rBody * 0.95, L.shoulderStartY + (L.neckBotY - L.shoulderStartY) * 0.35],
        [L.rNeck * 1.12, L.shoulderStartY + (L.neckBotY - L.shoulderStartY) * 0.78],
        [L.rNeck, L.neckBotY],
        [L.rNeck, L.neckTopY - 0.008 * S],
        [L.rNeck * 1.07, L.neckTopY],
        [0, L.neckTopY]
    ];
    const glassGeo = makeLatheProfile(glassProfile, 24);
    const glassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.96, 0],
        [L.rFoot * 1.02, 0.010 * S],
        [L.rFoot * 0.96, 0.018 * S],
        [0, 0.014 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('jar_base_foot_ring', footRingGeo, matTrim)));
    footRingGeo.dispose();

    const innerBaseGeo = makeLatheProfile([
        [0, 0.014 * S],
        [L.rFoot * 0.84, 0.014 * S],
        [L.rBody * 0.82, 0.023 * S],
        [0, 0.023 * S]
    ], 16);
    animGroup.add(makeMesh('jar_inner_base', innerBaseGeo, matTrim, false));
    innerBaseGeo.dispose();

    const shoulderRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.95, L.shoulderStartY - 0.005 * S],
        [L.rBody * 1.025, L.shoulderStartY - 0.001 * S],
        [L.rBody * 1.025, L.shoulderStartY + 0.009 * S],
        [L.rBody * 0.94, L.shoulderStartY + 0.012 * S]
    ], 22));
    animGroup.add(makeMesh('jar_shoulder_ring', shoulderRingGeo, matTrim));
    shoulderRingGeo.dispose();

    const innerLinerGeo = makeLatheProfile([
        [0, L.neckBotY + 0.006 * S],
        [L.rNeck * 0.88, L.neckBotY + 0.006 * S],
        [L.rNeck * 0.88, L.neckBotY + 0.022 * S],
        [0, L.neckBotY + 0.022 * S]
    ], 16);
    animGroup.add(makeMesh('jar_inner_liner', innerLinerGeo, matMetal, false));
    innerLinerGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capBotY],
        [L.rCap * 0.96, L.capBotY],
        [L.rCap, L.capBotY + 0.008 * S],
        [L.rCap, L.capTopY - 0.014 * S],
        [L.rCapCrown * 1.06, L.capTopY - 0.004 * S],
        [L.rCapCrown, L.capTopY],
        [0, L.capTopY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('jar_safety_cap', capGeo, matCap)));
    capGeo.dispose();

    const capCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capTopY - 0.003 * S],
        [L.rCapCrown * 0.90, L.capTopY - 0.003 * S],
        [L.rCapCrown * 0.86, L.capTopY + 0.007 * S],
        [0, L.capTopY + 0.007 * S]
    ], 20));
    const capCrownMesh = markNamedPart(makeMesh('jar_cap_crown_disc', capCrownGeo, matTrim));
    animGroup.add(capCrownMesh);
    capCrownGeo.dispose();

    const ribGeo = makeRoundedBox(0.011 * S, L.capH * 0.68, 0.012 * S, 0.0035 * S, 1, 2.3);
    const ribCount = 16;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const rib = makeMesh(`jar_cap_rib_${i + 1}`, ribGeo, matCap);
        const rPlace = L.rCap - 0.002 * S;
        rib.position.set(Math.sin(ang) * rPlace, L.capBotY + L.capH * 0.44, Math.cos(ang) * rPlace);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const capHalfTopGeo = makeLatheProfile([
        [0, 0],
        [L.rPill, 0],
        [L.rPill, L.pillHalfLen * 0.56],
        [L.rPill * 0.82, L.pillHalfLen * 0.86],
        [L.rPill * 0.42, L.pillHalfLen * 0.98],
        [0, L.pillHalfLen]
    ], 10);
    const capHalfBotGeo = makeLatheProfile([
        [0, -L.pillHalfLen],
        [L.rPill * 0.42, -L.pillHalfLen * 0.98],
        [L.rPill * 0.82, -L.pillHalfLen * 0.86],
        [L.rPill, -L.pillHalfLen * 0.56],
        [L.rPill, 0],
        [0, 0]
    ], 10);
    const tabletGeo = makeLatheProfile([
        [0, -L.tabletThick * 0.5],
        [L.rTablet * 0.80, -L.tabletThick * 0.5],
        [L.rTablet, -L.tabletThick * 0.18],
        [L.rTablet, L.tabletThick * 0.18],
        [L.rTablet * 0.80, L.tabletThick * 0.5],
        [0, L.tabletThick * 0.5]
    ], 10);

    const fillBotY = 0.036 * S;
    const fillMaxH = Math.max(0.05 * S, L.shoulderStartY - fillBotY - 0.018 * S);
    const fillTopY = fillBotY + fillMaxH * fillRatio;
    const layerCount = Math.max(2, Math.min(5, Math.round(2 + fillRatio * 3.2)));
    const rOrbitMax = L.rBody - 0.042 * S;
    let pillIdx = 0;

    for (let ly = 0; ly < layerCount; ly++) {
        const yLayer = layerCount === 1
            ? fillBotY + 0.01 * S
            : fillBotY + (ly / (layerCount - 1)) * (fillTopY - fillBotY);
        const itemsInLayer = ly % 2 === 0 ? 5 : 4;
        for (let k = 0; k < itemsInLayer; k++) {
            pillIdx++;
            const ang = (k / itemsInLayer) * Math.PI * 2 + ly * 0.65 + (rand() - 0.5) * 0.25;
            const radialFrac = k === 0 && ly % 2 === 1 ? 0.24 : 0.68 + (rand() - 0.5) * 0.22;
            const rPos = rOrbitMax * radialFrac;
            const px = Math.sin(ang) * rPos;
            const pz = Math.cos(ang) * rPos;
            const py = clamp(yLayer + (rand() - 0.5) * 0.010 * S, fillBotY, fillTopY, yLayer);
            const rx = (rand() - 0.5) * 1.45;
            const ry = rand() * Math.PI * 2;
            const rz = (rand() - 0.5) * 1.45;
            const isCoreGlow = (ly === layerCount - 1 && k === 0) || (ly === Math.floor(layerCount * 0.5) && k === 1);
            const isTablet = !isCoreGlow && (pillIdx % 4 === 0);

            if (isTablet) {
                const tab = makeMesh(`jar_tablet_${pillIdx}`, tabletGeo, matPillB, false);
                tab.position.set(px, py, pz);
                tab.rotation.set(rx, ry, rz);
                animGroup.add(tab);
            } else {
                const bodyMat = isCoreGlow ? matPillCore : matPillA;
                const halfA = makeMesh(`jar_capsule_a_${pillIdx}`, capHalfTopGeo, bodyMat, false);
                halfA.position.set(px, py, pz);
                halfA.rotation.set(rx, ry, rz);
                animGroup.add(halfA);
                const halfB = makeMesh(`jar_capsule_b_${pillIdx}`, capHalfBotGeo, matPillB, false);
                halfB.position.set(px, py, pz);
                halfB.rotation.set(rx, ry, rz);
                animGroup.add(halfB);
            }
        }
    }
    capHalfTopGeo.dispose();
    capHalfBotGeo.dispose();
    tabletGeo.dispose();

    if (hasSafetySealAndTag) {
        const tamperY = L.capBotY - 0.011 * S;
        const tamperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 1.02, tamperY],
            [L.rCap * 0.94, tamperY],
            [L.rCap * 0.94, tamperY + 0.010 * S],
            [L.rNeck * 1.02, tamperY + 0.010 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('jar_tamper_ring', tamperGeo, matTrim)));
        tamperGeo.dispose();

        const bridgeGeo = makeRoundedBox(0.008 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.2);
        for (let b = 0; b < 4; b++) {
            const ba = b * Math.PI * 0.5 + 0.35;
            const br = makeMesh(`jar_tamper_bridge_${b + 1}`, bridgeGeo, matTrim);
            br.position.set(Math.sin(ba) * L.rCap * 0.90, tamperY + 0.011 * S, Math.cos(ba) * L.rCap * 0.90);
            br.rotation.y = ba;
            animGroup.add(br);
        }
        bridgeGeo.dispose();

        const tabGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.2);
        const tamperTab = makeMesh('jar_tamper_tab', tabGeo, matTrim);
        tamperTab.position.set(L.rCap * 0.96, tamperY + 0.005 * S, 0);
        animGroup.add(tamperTab);
        tabGeo.dispose();

        const neckBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 0.98, L.neckBotY + 0.002 * S],
            [L.rNeck * 1.09, L.neckBotY + 0.004 * S],
            [L.rNeck * 1.09, L.neckBotY + 0.016 * S],
            [L.rNeck * 0.98, L.neckBotY + 0.018 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('jar_neck_foil_band', neckBandGeo, matMetal)));
        neckBandGeo.dispose();

        const cordPts = [];
        const rCord = L.rNeck * 1.13;
        const yCord = L.neckBotY + 0.010 * S;
        for (let c = 0; c < 18; c++) {
            const ca = (c / 18) * Math.PI * 2;
            cordPts.push([Math.sin(ca) * rCord, yCord, Math.cos(ca) * rCord]);
        }
        const neckCordGeo = makeTaperedTube(cordPts, 0.0042 * S, 20, 6, { closed: true });
        animGroup.add(makeMesh('jar_tag_neck_cord', neckCordGeo, matCord));
        neckCordGeo.dispose();

        const tagAz = -0.94;
        const sinT = Math.sin(tagAz), cosT = Math.cos(tagAz);
        const tagTopY = L.bodyH * 0.70;
        const tagBotY = L.bodyH * 0.42;
        const tagMidY = (tagTopY + tagBotY) * 0.5;
        let maxRAlongTag = L.rBody;
        for (let s = 0; s <= 6; s++) {
            const sy = tagBotY + (s / 6) * (tagTopY - tagBotY);
            maxRAlongTag = Math.max(maxRAlongTag, evalOuterR(sy));
        }
        const rTag = maxRAlongTag + 0.016 * S;
        const dropPts = [
            [sinT * rCord, yCord, cosT * rCord],
            [sinT * (L.rNeck * 1.24), L.neckBotY - 0.006 * S, cosT * (L.rNeck * 1.24)],
            [sinT * (maxRAlongTag + 0.014 * S), L.shoulderStartY + 0.010 * S, cosT * (maxRAlongTag + 0.014 * S)],
            [sinT * rTag, tagTopY + 0.004 * S, cosT * rTag]
        ];
        const dropCordGeo = makeTaperedTube(dropPts, 0.0036 * S, 10, 6);
        animGroup.add(makeMesh('jar_tag_drop_cord', dropCordGeo, matCord));
        dropCordGeo.dispose();

        const tagGeo = makeRoundedBox(0.044 * S, tagTopY - tagBotY, 0.008 * S, 0.003 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('jar_rx_hang_tag', tagGeo, matTag));
        tagMesh.position.set(sinT * rTag, tagMidY, cosT * rTag);
        tagMesh.rotation.y = tagAz;
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const gromGeo = makeLatheProfile([
            [0.003 * S, -0.005 * S],
            [0.007 * S, -0.005 * S],
            [0.007 * S, 0.005 * S],
            [0.003 * S, 0.005 * S]
        ], 10);
        const grom = makeMesh('jar_tag_grommet', gromGeo, matMetal);
        grom.position.set(sinT * rTag, tagTopY - 0.008 * S, cosT * rTag);
        grom.rotation.set(Math.PI * 0.5, 0, -tagAz);
        animGroup.add(grom);
        gromGeo.dispose();
    }

    const glassMidY = (0.008 * S + L.neckTopY) * 0.5;
    const bellyH = L.shoulderStartY - L.bellyBotY;
    const bellyMidY = (L.bellyBotY + L.shoulderStartY) * 0.5;
    const labelOffsetY = bellyMidY - glassMidY;

    mountSurfaceDecal('jar_front_rx_label', glassMesh, matRxLabel, [L.rBody * 1.48, bellyH * 0.78], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, labelOffsetY],
        conformToSurface: 'auto',
        parent: animGroup
    });

    mountSurfaceDecal('jar_back_dosage_label', glassMesh, matBackLabel, [L.rBody * 1.24, bellyH * 0.68], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0, labelOffsetY],
        conformToSurface: 'auto',
        parent: animGroup
    });

    const flatCapDiam = L.rCapCrown * 2 * 0.86;
    mountSurfaceDecal('jar_cap_top_decal', capCrownMesh, matCapDecal, [flatCapDiam * 0.86, flatCapDiam * 0.86], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035,
        parent: animGroup
    });

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pill_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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