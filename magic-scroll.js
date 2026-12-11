// Asset: magic_scroll | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'magic_scroll',
    name: 'Arcane Magic Scroll',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_scroll', 'spell_casting'],
    sceneTags: ['scroll', 'magic', 'parchment', 'arcane', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scrollLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.54, step: 0.04 },
        unfurlRatio: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 0.85, step: 0.15 },
        hasArcaneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Spell Scroll',
            values: { rarity: 'epic', accentColor: '', scrollLength: 0.44, unfurlRatio: 0.35, hasArcaneRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Pocket Scroll',
            values: { rarity: 'rare', accentColor: '', scrollLength: 0.34, unfurlRatio: 0.0, hasArcaneRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Eldritch Scroll',
            values: { rarity: 'legendary', accentColor: '', scrollLength: 0.54, unfurlRatio: 0.85, hasArcaneRing: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Casting Scroll',
            values: { rarity: 'epic', accentColor: '#00E5FF', scrollLength: 0.44, unfurlRatio: 0.45, hasArcaneRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Unringed Scroll',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', scrollLength: 0.40, unfurlRatio: 0.70, hasArcaneRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_spellbook', 'mage_staff', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scrollLength = clamp(options.scrollLength, 0.34, 0.54, 0.44);
    const unfurlRatio = clamp(options.unfurlRatio, 0.0, 0.85, 0.35);
    const hasArcaneRing = options.hasArcaneRing !== undefined ? Boolean(options.hasArcaneRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, scrollLength, unfurlRatio, hasArcaneRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { parchment: '#EFE3C6', edge: '#D4BE92', wood: '#6E4726', brass: '#B8C4D0', ribbon: '#2F6FD6', wax: '#9E2A3B', glow: '#00E5FF' },
        epic: { parchment: '#F3E5C8', edge: '#D8C094', wood: '#633D20', brass: '#D4A24C', ribbon: '#6D3BB8', wax: '#B8293D', glow: '#B37CFF' },
        legendary: { parchment: '#F7EBD0', edge: '#DFC48E', wood: '#523018', brass: '#E6B84C', ribbon: '#C93B4B', wax: '#C92A3E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isUnfurled = unfurlRatio > 0.04;
    const rollHalfW = scrollLength * 0.5 * S;
    const rRear = (isUnfurled ? 0.056 : 0.068) * S;
    const rFront = 0.032 * S;
    const sheetD = isUnfurled ? (0.15 + 0.24 * unfurlRatio) * S : 0;
    const rearZ = isUnfurled ? -sheetD * 0.5 : 0;
    const frontZ = isUnfurled ? sheetD * 0.5 : 0;
    const rodOverhang = 0.036 * S;
    const finialLen = 0.042 * S;
    const finialTipX = rollHalfW + rodOverhang + finialLen;
    const coreZ = isUnfurled ? (rearZ + frontZ) * 0.5 : 0;
    const coreY = rRear * 2 + 0.072 * S;

    const L = strictLayout({
        S,
        isUnfurled: isUnfurled ? 1 : 0,
        rollHalfW,
        rRear,
        rFront,
        rRod: 0.015 * S,
        rFinial: rRear * 0.52,
        rFrontFinial: rFront * 0.62,
        sheetW: rollHalfW * 1.90,
        sheetD,
        sheetThick: 0.009 * S,
        rearZ,
        frontZ,
        rodOverhang,
        finialLen,
        finialTipX,
        rWax: 0.028 * S,
        ribbonX: isUnfurled ? -rollHalfW * 0.56 : 0,
        coreZ,
        coreY,
        rCore: 0.024 * S,
        rRing: 0.094 * S
    });

    const matParchment = makeMat('mat_scroll_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'cloth', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_scroll_edge', 'secondary_trim', {
        color: pal.edge, roughness: 0.88, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_scroll_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWax = makeMat('mat_scroll_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matArcane = makeMat('mat_scroll_arcane', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRing = makeMat('mat_scroll_ring', 'emissive_core', {
        color: pal.brass, roughness: 0.22, metalness: 0.52, hdrMetalness: 0.88, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matWaxDecal = makeCanvasDecal('mat_wax_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.strokeStyle = '#F5D68E';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE4A3';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.72 : r * 0.28;
            const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_scroll_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        const rOuter = Math.min(w, h) * 0.38;
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a0 = (i * Math.PI) / 3;
            const a1 = ((i + 2) * Math.PI) / 3;
            ctx.moveTo(cx + Math.cos(a0) * rOuter * 0.74, cy + Math.sin(a0) * rOuter * 0.74);
            ctx.lineTo(cx + Math.cos(a1) * rOuter * 0.74, cy + Math.sin(a1) * rOuter * 0.74);
        }
        ctx.stroke();

        ctx.fillStyle = '#4A2F18';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ARCANA · LVL IX', cx, 64, w - 96);
        for (let row = 0; row < 3; row++) {
            const ly = h - 82 + row * 20;
            ctx.fillRect(64, ly, w * 0.28, 5);
            ctx.fillRect(w - 64 - w * 0.28, ly, w * 0.28, 5);
        }
    }, {
        width: 512, height: 384, roughness: 0.72, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scroll_parchment) matByName.mat_scroll_parchment.color.set(p.parchment);
        if (matByName.mat_scroll_edge) matByName.mat_scroll_edge.color.set(p.edge);
        if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
        if (matByName.mat_scroll_brass) matByName.mat_scroll_brass.color.set(p.brass);
        if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(p.ribbon);
        if (matByName.mat_scroll_wax) matByName.mat_scroll_wax.color.set(p.wax);
        if (matByName.mat_scroll_arcane) {
            matByName.mat_scroll_arcane.color.set(g);
            setDayEmissive(matByName.mat_scroll_arcane, g, 0.42);
            setNightEmissive(matByName.mat_scroll_arcane, g, 1.45);
        }
        if (matByName.mat_scroll_ring) {
            matByName.mat_scroll_ring.color.set(p.brass);
            setDayEmissive(matByName.mat_scroll_ring, g, 0.25);
            setNightEmissive(matByName.mat_scroll_ring, g, 1.10);
        }
        if (matByName.mat_scroll_rune_decal) {
            setDayEmissive(matByName.mat_scroll_rune_decal, g, 0.30);
            setNightEmissive(matByName.mat_scroll_rune_decal, g, 1.35);
        }
        if (matByName.mat_wax_seal_decal) {
            setNightEmissive(matByName.mat_wax_seal_decal, g, 0.55);
        }
    });

    const addScrollRollAssembly = (prefix, zPos, rRoll, rFin, includeGems) => {
        const hw = L.rollHalfW;
        const rollGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hw], [rRoll * 0.90, -hw], [rRoll, -hw + 0.012 * S],
            [rRoll * 0.97, -hw * 0.45], [rRoll * 1.01, 0], [rRoll * 0.97, hw * 0.45],
            [rRoll, hw - 0.012 * S], [rRoll * 0.90, hw], [0, hw]
        ], 18));
        const rollMesh = makeMesh(`${prefix}_parchment_roll`, rollGeo, matParchment);
        rollMesh.rotation.z = -Math.PI * 0.5;
        rollMesh.position.set(0, rRoll, zPos);
        animGroup.add(markNamedPart(rollMesh));
        rollGeo.dispose();

        const coilRingGeo = makeLatheProfile([
            [rRoll * 0.44, -0.005 * S], [rRoll * 0.78, -0.005 * S],
            [rRoll * 0.78, 0.006 * S], [rRoll * 0.44, 0.006 * S], [rRoll * 0.44, -0.005 * S]
        ], 16);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const coil = makeMesh(`${prefix}_coil_end_${side}`, coilRingGeo, matEdge);
            coil.rotation.z = -Math.PI * 0.5;
            coil.position.set(sgn * (hw + 0.002 * S), rRoll, zPos);
            animGroup.add(coil);
        }
        coilRingGeo.dispose();

        const rodHalf = hw + L.rodOverhang;
        const rodGeo = makeLatheProfile([
            [0, -rodHalf], [L.rRod, -rodHalf], [L.rRod, rodHalf], [0, rodHalf]
        ], 12);
        const rodMesh = makeMesh(`${prefix}_wood_dowel`, rodGeo, matWood);
        rodMesh.rotation.z = -Math.PI * 0.5;
        rodMesh.position.set(0, rRoll, zPos);
        animGroup.add(rodMesh);
        rodGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRod * 0.92, -0.010 * S], [rFin * 0.92, -0.010 * S],
            [rFin * 1.02, 0], [rFin * 0.92, 0.010 * S],
            [L.rRod * 0.92, 0.010 * S], [L.rRod * 0.92, -0.010 * S]
        ], 14));
        const finGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rRod * 1.15, 0], [rFin * 0.78, L.finialLen * 0.22],
            [rFin, L.finialLen * 0.54], [rFin * 0.62, L.finialLen * 0.84],
            [rFin * 0.34, L.finialLen], [0, L.finialLen]
        ], 14));
        const gemGeo = includeGems ? makeFaceted(new THREE.OctahedronGeometry(rFin * 0.42, 0)) : null;

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const collar = makeMesh(`${prefix}_collar_${side}`, collarGeo, matBrass);
            collar.rotation.z = -Math.PI * 0.5;
            collar.position.set(sgn * (hw + 0.014 * S), rRoll, zPos);
            animGroup.add(collar);

            const finial = makeMesh(`${prefix}_finial_${side}`, finGeo, matBrass);
            finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            finial.position.set(sgn * (hw + L.rodOverhang - 0.006 * S), rRoll, zPos);
            animGroup.add(markNamedPart(finial));

            if (gemGeo) {
                const gem = makeMesh(`${prefix}_finial_gem_${side}`, gemGeo, matArcane, false);
                gem.position.set(sgn * (hw + L.rodOverhang + L.finialLen - 0.004 * S), rRoll, zPos);
                animGroup.add(gem);
            }
        }
        collarGeo.dispose();
        finGeo.dispose();
        if (gemGeo) gemGeo.dispose();
    };

    addScrollRollAssembly('scroll_rear', L.rearZ, L.rRear, L.rFinial, true);

    const ribbonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRear * 0.96, -0.022 * S], [L.rRear + 0.009 * S, -0.022 * S],
        [L.rRear + 0.011 * S, 0], [L.rRear + 0.009 * S, 0.022 * S],
        [L.rRear * 0.96, 0.022 * S], [L.rRear * 0.96, -0.022 * S]
    ], 18));
    const ribbonMesh = makeMesh('scroll_ribbon_band', ribbonGeo, matRibbon);
    ribbonMesh.rotation.z = -Math.PI * 0.5;
    ribbonMesh.position.set(L.ribbonX, L.rRear, L.rearZ);
    animGroup.add(markNamedPart(ribbonMesh));
    ribbonGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.3));
    for (const [ci, czOff] of [['front', L.rRear + 0.006 * S], ['back', -(L.rRear + 0.006 * S)]]) {
        const clasp = makeMesh(`scroll_ribbon_clasp_${ci}`, claspGeo, matBrass);
        clasp.position.set(L.ribbonX, L.rRear * 1.18, L.rearZ + czOff * 0.95);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const waxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rWax, 0], [L.rWax * 1.06, 0.005 * S], [L.rWax * 0.90, 0.010 * S],
        [L.rWax * 0.78, 0.007 * S], [0, 0.007 * S]
    ], 16));
    const waxMesh = makeMesh('scroll_wax_seal', waxGeo, matWax);
    if (isUnfurled) {
        waxMesh.position.set(L.ribbonX, L.rRear * 2 + 0.005 * S, L.rearZ + 0.014 * S);
        waxMesh.rotation.x = 0.22;
    } else {
        waxMesh.position.set(L.ribbonX, L.rRear * 1.14, L.rearZ + L.rRear + 0.006 * S);
        waxMesh.rotation.x = Math.PI * 0.44;
    }
    animGroup.add(markNamedPart(waxMesh));
    waxGeo.dispose();

    mountSurfaceDecal('scroll_wax_seal_crest', waxMesh, matWaxDecal, [L.rWax * 1.62, L.rWax * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, conformToSurface: false
    });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const tailPts = isUnfurled ? [
            [L.ribbonX + sgn * 0.008 * S, L.rRear * 1.05, L.rearZ - L.rRear - 0.004 * S],
            [L.ribbonX + sgn * 0.028 * S, L.rRear * 0.55, L.rearZ - L.rRear - 0.024 * S],
            [L.ribbonX + sgn * 0.048 * S, 0.010 * S, L.rearZ - L.rRear - 0.048 * S]
        ] : [
            [L.ribbonX + sgn * 0.008 * S, L.rRear * 0.96, L.rearZ + L.rRear + 0.004 * S],
            [L.ribbonX + sgn * 0.032 * S, L.rRear * 0.46, L.rearZ + L.rRear + 0.036 * S],
            [L.ribbonX + sgn * 0.056 * S, 0.010 * S, L.rearZ + L.rRear + 0.072 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.011 * S, 0.014 * S, 0.016 * S], 10, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`scroll_ribbon_tail_${side}`, tailGeo, matRibbon));
        tailGeo.dispose();
    }

    const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.finialTipX - 0.010 * S, L.rRear, L.rearZ], {
        role: 'cloth_chain', kind: 'skinned_bone', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
    });
    const tasselPts = [
        [0, 0, 0],
        [0.018 * S, -L.rRear * 0.46, 0.012 * S],
        [0.034 * S, -(L.rRear - 0.016 * S), 0.026 * S]
    ];
    const tasselRig = makeSkinnedTube('scroll_tassel_cord', tasselPts, [0.005 * S, 0.006 * S, 0.013 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8
    });
    const tasselCapGeo = makeLatheProfile([
        [0, -0.008 * S], [0.009 * S, -0.008 * S], [0.007 * S, 0.008 * S], [0, 0.008 * S]
    ], 10);
    const tasselCap = makeMesh('scroll_tassel_cap', tasselCapGeo, matBrass);
    tasselCap.position.set(0.006 * S, -0.008 * S, 0.004 * S);
    tasselRig.bones[0].add(tasselCap);
    tasselCapGeo.dispose();

    if (isUnfurled) {
        addScrollRollAssembly('scroll_front', L.frontZ, L.rFront, L.rFrontFinial, false);

        const zA = L.rearZ + L.rRear * 0.25;
        const yA = L.rRear * 1.82;
        const zB = L.frontZ - L.rFront * 0.25;
        const yB = L.rFront * 1.76;
        const spanLen = Math.hypot(zB - zA, yB - yA) + 0.016 * S;
        const tiltX = Math.atan2(-(yB - yA), zB - zA);
        const midZ = (zA + zB) * 0.5;
        const midY = (yA + yB) * 0.5;

        const sheetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW, L.sheetThick, spanLen, 0.003 * S, 1, 2.2));
        const sheetMesh = makeMesh('scroll_parchment_sheet', sheetGeo, matParchment);
        sheetMesh.position.set(0, midY, midZ);
        sheetMesh.rotation.x = tiltX;
        animGroup.add(markNamedPart(sheetMesh));
        sheetGeo.dispose();

        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.sheetThick + 0.004 * S, spanLen * 0.92, 0.002 * S, 1, 2.2));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const trim = makeMesh(`scroll_sheet_trim_${side}`, trimGeo, matBrass);
            trim.position.set(sgn * (L.sheetW * 0.5 - 0.004 * S), midY, midZ);
            trim.rotation.x = tiltX;
            animGroup.add(trim);
        }
        trimGeo.dispose();

        mountSurfaceDecal('scroll_arcane_runes', sheetMesh, matRuneDecal, [L.sheetW * 0.84, spanLen * 0.78], {
            face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: false
        });
    }

    if (hasArcaneRing) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        });
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
        const crystal = makeMesh('arcane_core_crystal', crystalGeo, matArcane, false);
        crystal.scale.set(0.82, 1.35, 0.82);
        crystal.userData.allowFloat = true;
        corePivot.add(markNamedPart(crystal));
        crystalGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCore * 1.15, -0.005 * S], [L.rCore * 1.42, 0], [L.rCore * 1.15, 0.005 * S], [L.rCore * 1.15, -0.005 * S]
        ], 8));
        const bezel = makeMesh('arcane_core_bezel', bezelGeo, matBrass, false);
        bezel.userData.allowFloat = true;
        corePivot.add(bezel);
        bezelGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, L.coreZ], {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing - 0.008 * S, -0.004 * S], [L.rRing, -0.004 * S],
            [L.rRing + 0.003 * S, 0], [L.rRing, 0.004 * S],
            [L.rRing - 0.008 * S, 0.004 * S], [L.rRing - 0.008 * S, -0.004 * S]
        ], 24));
        const sigilRing = makeMesh('arcane_sigil_ring', ringGeo, matRing, false);
        sigilRing.userData.allowFloat = true;
        ringPivot.add(markNamedPart(sigilRing));
        ringGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const pip = makeMesh(`arcane_ring_pip_${i + 1}`, pipGeo, matArcane, false);
            pip.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rRear, L.coreZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_scroll_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}