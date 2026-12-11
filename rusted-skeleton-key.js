// Asset: rusted_skeleton_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rusted_skeleton_key',
    name: 'Rusted Skeleton Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'unlock_mechanism'],
    sceneTags: ['key', 'skeleton_key', 'rusted', 'dungeon', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        patina: { type: 'select', group: 'style', default: 'rusted_iron', options: ['rusted_iron', 'verdigris_brass', 'cursed_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toothCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasKeyringTag: { type: 'boolean', group: 'structure', default: true },
        shaftLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rusted Dungeon Key', values: { patina: 'rusted_iron', accentColor: '', toothCount: 4, hasKeyringTag: true, shaftLength: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Cell Key', values: { patina: 'rusted_iron', accentColor: '', toothCount: 3, hasKeyringTag: false, shaftLength: 0.85, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Vault Key', values: { patina: 'verdigris_brass', accentColor: '', toothCount: 5, hasKeyringTag: true, shaftLength: 1.20, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Cursed Night Key', values: { patina: 'cursed_obsidian', accentColor: '#00E5FF', toothCount: 4, hasKeyringTag: true, shaftLength: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Verdigris Key', values: { patina: 'verdigris_brass', accentColor: '#FF9E2C', toothCount: 5, hasKeyringTag: false, shaftLength: 0.95, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ancient_iron_padlock', 'stylized_treasure_chest', 'dungeon_cell_lantern', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const patina = pick(options.patina, ['rusted_iron', 'verdigris_brass', 'cursed_obsidian'], 'rusted_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toothCount = clampInt(options.toothCount, 3, 5, 4);
    const hasKeyringTag = options.hasKeyringTag !== undefined ? Boolean(options.hasKeyringTag) : true;
    const shaftLength = clamp(options.shaftLength, 0.82, 1.22, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ patina, accentColor, toothCount, hasKeyringTag, shaftLength, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: patina === 'cursed_obsidian' ? 'epic' : patina === 'verdigris_brass' ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        rusted_iron: { iron: '#3E434B', rust: '#8B4423', brass: '#C99846', leather: '#5A3A22', wax: '#9B2D30', core: '#FF9E2C' },
        verdigris_brass: { iron: '#4A5D57', rust: '#4F8A7B', brass: '#D4A24C', leather: '#6B4628', wax: '#7A3548', core: '#56E39F' },
        cursed_obsidian: { iron: '#2A2D36', rust: '#5E3845', brass: '#9E8762', leather: '#3B2B2E', wax: '#6A234E', core: '#00E5FF' }
    };
    const pal = PALETTES[patina] || PALETTES.rusted_iron;
    const coreHex = resolveHex(accentColor, pal.core);

    const shaftH = 0.275 * shaftLength * S;
    const bowHalfH = 0.088 * S;
    const bowBottomY = shaftH - 0.012 * S;
    const bowCenterY = bowBottomY + bowHalfH;
    const bowTopY = bowCenterY + bowHalfH;

    const L = strictLayout({
        S, shaftH, bowHalfH, bowBottomY, bowCenterY, bowTopY,
        totalH: bowTopY + 0.048 * S,
        rShaft: 0.020 * S,
        rTip: 0.026 * S,
        rCollar: 0.033 * S,
        rRivet: 0.0065 * S,
        bowHalfW: 0.104 * S,
        bowThick: 0.032 * S,
        rScroll: 0.014 * S,
        rGem: 0.017 * S,
        rEye: 0.0085 * S,
        bitBotY: 0.036 * S,
        bitTopY: Math.min(0.148 * S, shaftH * 0.56),
        bitW: 0.118 * S,
        bitThick: 0.020 * S,
        rKeyring: 0.042 * S,
        tagW: 0.058 * S,
        tagH: 0.082 * S,
        tagThick: 0.012 * S,
        rSeal: 0.015 * S
    });

    const matIron = makeMat('mat_key_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRust = makeMat('mat_key_rust', 'stone_mineral', {
        color: pal.rust, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_key_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        weathering: 'subtle'
    });
    const matLeather = makeMat('mat_key_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matWax = makeMat('mat_key_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matCore = makeMat('mat_key_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSocketDark = makeMat('mat_key_recess', 'stone_mineral', {
        color: '#1D1F24', roughness: 0.84, metalness: 0.08
    });

    const matTagDecal = makeCanvasDecal('mat_key_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D9C29C';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#3A2618';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.38, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 10, h * 0.42);
        ctx.lineTo(w * 0.5 + 10, h * 0.42);
        ctx.lineTo(w * 0.5 + 16, h * 0.58);
        ctx.lineTo(w * 0.5 - 16, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#4A2B18';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL IV', w * 0.5, h * 0.78, w - 56);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.patina] || PALETTES.rusted_iron;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_key_iron) matByName.mat_key_iron.color.set(p.iron);
        if (matByName.mat_key_rust) matByName.mat_key_rust.color.set(p.rust);
        if (matByName.mat_key_brass) matByName.mat_key_brass.color.set(p.brass);
        if (matByName.mat_key_leather) matByName.mat_key_leather.color.set(p.leather);
        if (matByName.mat_key_wax) matByName.mat_key_wax.color.set(p.wax);
        if (matByName.mat_key_core) {
            matByName.mat_key_core.color.set(cHex);
            setDayEmissive(matByName.mat_key_core, cHex, 0.25);
            setNightEmissive(matByName.mat_key_core, cHex, 1.45);
        }
    });

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTip * 0.88, 0],
        [L.rTip, 0.012 * S],
        [L.rTip * 0.94, 0.024 * S],
        [L.rShaft * 0.92, 0.032 * S],
        [L.rShaft, L.shaftH * 0.45],
        [L.rShaft * 1.08, L.shaftH * 0.86],
        [L.rCollar * 0.92, L.shaftH + 0.012 * S],
        [0, L.shaftH + 0.016 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('key_shaft_barrel', shaftGeo, matIron)));
    shaftGeo.dispose();

    const collarHeights = [0.026 * S, L.bitTopY + 0.018 * S, L.bowBottomY - 0.008 * S];
    const collarRadii = [L.rTip * 1.08, L.rCollar * 0.88, L.rCollar * 1.06];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);
    for (let ci = 0; ci < collarHeights.length; ci++) {
        const cy = collarHeights[ci];
        const cr = collarRadii[ci];
        const ch = (ci === 2 ? 0.026 : 0.018) * S;
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, cy - ch * 0.5],
            [cr * 0.88, cy - ch * 0.5],
            [cr, cy - ch * 0.22],
            [cr, cy + ch * 0.22],
            [cr * 0.88, cy + ch * 0.5],
            [0, cy + ch * 0.5]
        ], 14));
        animGroup.add(makeMesh(`key_collar_ring_${ci + 1}`, cGeo, ci === 1 ? matIron : matBrass));
        cGeo.dispose();

        for (let ri = 0; ri < 4; ri++) {
            const ang = (ri * Math.PI * 0.5) + (ci * Math.PI * 0.25);
            const rv = makeMesh(`key_collar_${ci + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
            rv.position.set(Math.cos(ang) * (cr - 0.001 * S), cy, Math.sin(ang) * (cr - 0.001 * S));
            animGroup.add(rv);
        }
    }

    const bowPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.118 * S, L.bowThick, 0.012 * S, 2, 2.35));
    const bowPlate = makeMesh('key_bow_medallion_plate', bowPlateGeo, matIron);
    bowPlate.position.set(0, L.bowCenterY, 0);
    animGroup.add(markNamedPart(bowPlate));
    bowPlateGeo.dispose();

    const neckGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, L.bowThick + 0.008 * S, 0.009 * S, 2, 2.3));
    const neckGusset = makeMesh('key_bow_neck_gusset', neckGussetGeo, matBrass);
    neckGusset.position.set(0, L.bowBottomY + 0.016 * S, 0);
    animGroup.add(neckGusset);
    neckGussetGeo.dispose();

    for (const side of [-1, 1]) {
        const tag = side < 0 ? 'l' : 'r';
        const scrollPts = [
            [side * 0.022 * S, L.bowBottomY + 0.014 * S, 0],
            [side * (L.bowHalfW * 0.78), L.bowBottomY + 0.028 * S, 0],
            [side * L.bowHalfW, L.bowCenterY - 0.010 * S, 0],
            [side * (L.bowHalfW * 0.94), L.bowCenterY + 0.046 * S, 0],
            [side * (L.bowHalfW * 0.48), L.bowTopY - 0.004 * S, 0],
            [side * 0.014 * S, L.bowTopY + 0.006 * S, 0]
        ];
        const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            scrollPts,
            [L.rScroll * 1.15, L.rScroll, L.rScroll * 1.12, L.rScroll * 0.98, L.rScroll * 0.92, L.rScroll * 1.05],
            16, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] }
        ));
        animGroup.add(markNamedPart(makeMesh(`key_bow_scroll_${tag}`, scrollGeo, matIron)));
        scrollGeo.dispose();

        const hornPts = [
            [side * 0.042 * S, L.bowCenterY + 0.014 * S, 0],
            [side * (L.bowHalfW * 0.72), L.bowCenterY + 0.006 * S, 0],
            [side * (L.bowHalfW * 0.92), L.bowCenterY - 0.012 * S, 0]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.008 * S, 0.007 * S, 0.009 * S], 8, 6);
        animGroup.add(makeMesh(`key_bow_brace_${tag}`, hornGeo, matBrass));
        hornGeo.dispose();
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bowTopY - 0.010 * S],
        [0.026 * S, L.bowTopY - 0.004 * S],
        [0.016 * S, L.bowTopY + 0.010 * S],
        [0.022 * S, L.bowTopY + 0.022 * S],
        [0.010 * S, L.bowTopY + 0.036 * S],
        [0, L.bowTopY + 0.046 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('key_bow_crown_finial', finialGeo, matBrass)));
    finialGeo.dispose();

    const skullCraniumGeo = makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 3.0, scaleX: 1.05, scaleY: 0.98, scaleZ: 0.56, seed: 17 });
    const skullCranium = makeMesh('key_skull_cranium', skullCraniumGeo, matBrass);
    skullCranium.position.set(0, L.bowCenterY + 0.010 * S, L.bowThick * 0.42);
    animGroup.add(markNamedPart(skullCranium));
    skullCraniumGeo.dispose();

    const skullJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.3));
    const skullJaw = makeMesh('key_skull_jaw', skullJawGeo, matBrass);
    skullJaw.position.set(0, L.bowCenterY - 0.024 * S, L.bowThick * 0.40);
    animGroup.add(skullJaw);
    skullJawGeo.dispose();

    const eyeSocketGeo = new THREE.SphereGeometry(L.rEye, 8, 6);
    const eyePipGeo = new THREE.SphereGeometry(L.rEye * 0.48, 6, 5);
    for (const side of [-1, 1]) {
        const tag = side < 0 ? 'l' : 'r';
        const sock = makeMesh(`key_skull_eye_socket_${tag}`, eyeSocketGeo, matSocketDark, false);
        sock.scale.set(1.0, 1.12, 0.58);
        sock.position.set(side * 0.015 * S, L.bowCenterY + 0.005 * S, L.bowThick * 0.42 + 0.016 * S);
        animGroup.add(sock);

        const pip = makeMesh(`key_skull_eye_rune_${tag}`, eyePipGeo, matCore, false);
        pip.position.set(side * 0.015 * S, L.bowCenterY + 0.005 * S, L.bowThick * 0.42 + 0.019 * S);
        animGroup.add(pip);
    }
    eyeSocketGeo.dispose();
    eyePipGeo.dispose();

    const noseGeo = makeFaceted(new THREE.ConeGeometry(0.0055 * S, 0.011 * S, 4));
    const nose = makeMesh('key_skull_nasal', noseGeo, matSocketDark, false);
    nose.position.set(0, L.bowCenterY - 0.008 * S, L.bowThick * 0.42 + 0.017 * S);
    animGroup.add(nose);
    noseGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.092 * S, 0.014 * S, 0.006 * S, 2, 2.3));
    const backPlate = makeMesh('key_bow_back_escutcheon', backPlateGeo, matBrass);
    backPlate.position.set(0, L.bowCenterY, -L.bowThick * 0.5 - 0.003 * S);
    animGroup.add(markNamedPart(backPlate));
    backPlateGeo.dispose();

    for (const [rx, ry] of [[-0.024, 0.032], [0.024, 0.032], [-0.024, -0.032], [0.024, -0.032]]) {
        const br = makeMesh(`key_back_rivet_${rx > 0 ? 'r' : 'l'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matIron);
        br.position.set(rx * S, L.bowCenterY + ry * S, -L.bowThick * 0.5 - 0.009 * S);
        animGroup.add(br);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY + 0.032 * S, L.bowThick * 0.5 + 0.014 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('key_ward_crystal', gemGeo, matCore, false);
    gemMesh.scale.set(0.86, 1.18, 0.62);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    const prongGeo = makeRoundedBox(0.007 * S, 0.016 * S, 0.014 * S, 0.002 * S, 1, 2.4);
    for (let pi = 0; pi < 4; pi++) {
        const ang = (pi * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`key_gem_prong_${pi + 1}`, prongGeo, matIron);
        prong.position.set(Math.cos(ang) * L.rGem * 0.74, Math.sin(ang) * L.rGem * 0.92, -0.002 * S);
        prong.rotation.z = ang + Math.PI * 0.5;
        corePivot.add(prong);
    }
    prongGeo.dispose();

    const bitH = L.bitTopY - L.bitBotY;
    const bitCenterY = (L.bitBotY + L.bitTopY) * 0.5;
    const bitSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, bitH, L.bitThick, 0.005 * S, 2, 2.35));
    const bitSpine = makeMesh('key_bit_spine', bitSpineGeo, matIron);
    bitSpine.position.set(L.rShaft * 0.45 + 0.026 * S, bitCenterY, 0);
    animGroup.add(markNamedPart(bitSpine));
    bitSpineGeo.dispose();

    const bitInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, bitH * 0.78, L.bitThick + 0.010 * S, 0.003 * S, 1, 2.3));
    const bitInlay = makeMesh('key_bit_brass_inlay', bitInlayGeo, matBrass);
    bitInlay.position.set(L.rShaft + 0.022 * S, bitCenterY, 0);
    animGroup.add(bitInlay);
    bitInlayGeo.dispose();

    const toothProfiles = [1.0, 0.68, 0.92, 0.58, 0.86];
    const toothStep = bitH / toothCount;
    const toothH = toothStep * 0.58;
    for (let ti = 0; ti < toothCount; ti++) {
        const tLen = (0.042 + 0.036 * toothProfiles[ti % toothProfiles.length]) * S;
        const ty = L.bitBotY + (ti + 0.5) * toothStep;
        const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(tLen, toothH, L.bitThick * 0.88, 0.004 * S, 2, 2.35));
        const tooth = makeMesh(`key_bit_tooth_${ti + 1}`, tGeo, matIron);
        tooth.position.set(L.rShaft * 0.45 + 0.044 * S + tLen * 0.5, ty, 0);
        animGroup.add(markNamedPart(tooth));
        tGeo.dispose();
    }

    const rustSpots = [
        [L.rShaft * 0.82, L.shaftH * 0.66, L.rShaft * 0.45, 0.015, [0.9, 1.35, 0.7]],
        [-L.rShaft * 0.78, L.shaftH * 0.34, -L.rShaft * 0.42, 0.014, [0.85, 1.25, 0.75]],
        [L.bowHalfW * 0.94, L.bowCenterY + 0.012 * S, 0.006 * S, 0.015, [0.8, 1.2, 0.9]],
        [-L.bowHalfW * 0.86, L.bowCenterY + 0.038 * S, -0.005 * S, 0.014, [0.9, 1.1, 0.85]],
        [L.rShaft + 0.042 * S, bitCenterY + bitH * 0.22, L.bitThick * 0.36, 0.013, [1.2, 0.85, 0.6]]
    ];
    for (let ri = 0; ri < rustSpots.length; ri++) {
        const [rx, ry, rz, rad, sc] = rustSpots[ri];
        const rGeo = makeSmoothBlob(rad * S, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: sc[0], scaleY: sc[1], scaleZ: sc[2], seed: 41 + ri * 7 });
        const rMesh = makeMesh(`key_rust_crust_${ri + 1}`, rGeo, matRust);
        rMesh.position.set(rx, ry, rz);
        rMesh.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.25);
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    if (hasKeyringTag) {
        const ringCx = -L.bowHalfW * 0.94 - 0.024 * S;
        const ringCy = L.bowCenterY - 0.036 * S;
        const ringPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([ringCx + Math.cos(a) * L.rKeyring, ringCy + Math.sin(a) * L.rKeyring, Math.sin(a * 2) * 0.003 * S]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0068 * S, 18, 7, { closed: true }));
        animGroup.add(markNamedPart(makeMesh('key_split_keyring', ringGeo, matIron)));
        ringGeo.dispose();

        const shacklePts = [
            [ringCx - 0.006 * S, ringCy - L.rKeyring + 0.004 * S, 0],
            [ringCx - 0.010 * S, ringCy - L.rKeyring - 0.014 * S, 0.005 * S],
            [ringCx - 0.008 * S, ringCy - L.rKeyring - 0.028 * S, 0]
        ];
        const shackleGeo = makeTaperedTube(shacklePts, 0.0048 * S, 8, 6);
        animGroup.add(makeMesh('key_tag_shackle', shackleGeo, matBrass));
        shackleGeo.dispose();

        const tagCy = ringCy - L.rKeyring - 0.024 * S - L.tagH * 0.44;
        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagThick, 0.005 * S, 2, 2.35));
        const tagMesh = makeMesh('key_leather_cell_tag', tagGeo, matLeather);
        tagMesh.position.set(ringCx - 0.008 * S, tagCy, 0);
        tagMesh.rotation.set(0.04, 0.14, -0.08);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('key_tag_label_decal', tagMesh, matTagDecal, [L.tagW * 0.78, L.tagH * 0.78], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagMesh
        });

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.tagThick * 0.56], [0.009 * S, -L.tagThick * 0.56],
            [0.009 * S, L.tagThick * 0.56], [0, L.tagThick * 0.56]
        ], 10));
        const gromMesh = makeMesh('key_tag_grommet', gromGeo, matBrass);
        gromMesh.rotation.x = Math.PI * 0.5;
        gromMesh.position.set(0, L.tagH * 0.36, 0);
        tagMesh.add(gromMesh);
        gromGeo.dispose();

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSeal, 0], [L.rSeal * 0.92, 0.007 * S],
            [L.rSeal * 0.62, 0.005 * S], [L.rSeal * 0.54, 0.009 * S], [0, 0.009 * S]
        ], 12));
        const sealMesh = makeMesh('key_tag_wax_seal', sealGeo, matWax);
        sealMesh.rotation.x = -Math.PI * 0.5;
        sealMesh.position.set(L.tagW * 0.16, -L.tagH * 0.24, -L.tagThick * 0.45);
        tagMesh.add(sealMesh);
        sealGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skeleton_key_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}