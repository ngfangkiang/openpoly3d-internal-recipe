// Asset: isometric_brass_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'isometric_brass_key',
    name: 'Isometric Brass Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'unlock_mechanism', 'quest_item'],
    sceneTags: ['key', 'brass', 'isometric', 'loot', 'pickup', 'dungeon', 'vintage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'gilded_royal', 'oxidized_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasOrnateFiligree: { type: 'boolean', group: 'structure', default: true },
        hasLeatherFob: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Master Vault Key',
            values: { finish: 'antique_brass', accentColor: '', shaftLength: 1.0, hasOrnateFiligree: true, hasLeatherFob: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Desk Key',
            values: { finish: 'oxidized_bronze', accentColor: '', shaftLength: 0.80, hasOrnateFiligree: false, hasLeatherFob: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Royal Cathedral Key',
            values: { finish: 'gilded_royal', accentColor: '', shaftLength: 1.25, hasOrnateFiligree: true, hasLeatherFob: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Arcane Glowing Key',
            values: { finish: 'antique_brass', accentColor: '#00E5FF', shaftLength: 1.05, hasOrnateFiligree: true, hasLeatherFob: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Skeleton Ward Key',
            values: { finish: 'oxidized_bronze', accentColor: '#FF3B6B', shaftLength: 1.15, hasOrnateFiligree: false, hasLeatherFob: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ornate_brass_padlock', 'stylized_treasure_chest', 'golden_elixir_flask', 'wax_sealed_scroll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['antique_brass', 'gilded_royal', 'oxidized_bronze'], 'antique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.80, 1.25, 1.0);
    const hasOrnateFiligree = options.hasOrnateFiligree !== undefined ? Boolean(options.hasOrnateFiligree) : true;
    const hasLeatherFob = options.hasLeatherFob !== undefined ? Boolean(options.hasLeatherFob) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, hasOrnateFiligree, hasLeatherFob, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_royal' ? 'legendary' : finish === 'oxidized_bronze' ? 'rare' : 'epic'
    });

    const PALETTES = {
        antique_brass: { brass: '#D4A24C', trim: '#6B4D28', leather: '#5A3A22', gem: '#2ECC71', tagBg: '#7A4E2D' },
        gilded_royal: { brass: '#E8BC58', trim: '#7D5824', leather: '#4B2A22', gem: '#2F81F7', tagBg: '#69342B' },
        oxidized_bronze: { brass: '#B68952', trim: '#465852', leather: '#473629', gem: '#FF9E2C', tagBg: '#5C4432' }
    };
    const pal = PALETTES[finish] || PALETTES.antique_brass;
    const gemHex = resolveHex(accentColor, pal.gem);

    const shaftSpan = 0.255 * shaftLength * S;
    const collarY = 0.036 * S + shaftSpan;
    const collarH = 0.044 * S;
    const rBow = 0.092 * S;
    const bowCenterY = collarY + collarH + rBow * 0.78;
    const totalH = bowCenterY + rBow * 1.15 + (hasOrnateFiligree ? 0.042 * S : 0.0);

    const L = strictLayout({
        S,
        shaftLength,
        finialH: 0.038 * S,
        rShaft: 0.0185 * S,
        rFinialBase: 0.025 * S,
        shaftSpan,
        collarY,
        collarH,
        rCollar: 0.033 * S,
        rBow,
        bowD: 0.022 * S,
        bowBevel: 0.004 * S,
        bowCenterY,
        rMedallion: 0.035 * S,
        rGem: 0.022 * S,
        bitBotY: 0.048 * S,
        bitTopY: 0.156 * S,
        bitW: 0.096 * S,
        bitD: 0.017 * S,
        gripBotY: 0.036 * S + shaftSpan * 0.54,
        gripTopY: 0.036 * S + shaftSpan * 0.88,
        totalH
    });

    const matBrass = makeMat('mat_key_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_key_bronze_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.52,
        metalness: 0.44,
        hdrMetalness: 0.72
    });
    const matLeather = makeMat('mat_key_leather', 'wood_natural', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matGem = makeMat('mat_key_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.16,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_key_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.tagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#F5DCA0';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.42);
        ctx.lineTo(w * 0.56, h * 0.42);
        ctx.lineTo(w * 0.60, h * 0.58);
        ctx.lineTo(w * 0.40, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VAULT 07', w * 0.5, h * 0.77, w * 0.74);
    }, {
        width: 256,
        height: 320,
        roughness: 0.74,
        metalness: 0.05,
        transparent: false,
        fallbackColor: pal.tagBg
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.antique_brass;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_brass) matByName.mat_key_brass.color.set(p.brass);
        if (matByName.mat_key_bronze_trim) matByName.mat_key_bronze_trim.color.set(p.trim);
        if (matByName.mat_key_leather) matByName.mat_key_leather.color.set(p.leather);
        if (matByName.mat_key_gem) {
            matByName.mat_key_gem.color.set(g);
            setDayEmissive(matByName.mat_key_gem, g, 0.28);
            setNightEmissive(matByName.mat_key_gem, g, 1.45);
        }
    });

    // 1. Primary Structure: Turned Bottom Finial, Tapered Barrel Shaft & Neck Collar
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFinialBase, 0],
        [L.rFinialBase * 1.04, 0.008 * S],
        [L.rShaft * 0.92, 0.018 * S],
        [L.rShaft * 1.26, 0.027 * S],
        [L.rShaft * 1.04, L.finialH],
        [0, L.finialH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_bottom_finial', finialGeo, matBrass)));
    finialGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.finialH - 0.008 * S],
        [L.rShaft * 0.94, L.finialH - 0.008 * S],
        [L.rShaft * 0.96, L.bitTopY],
        [L.rShaft * 1.04, L.gripBotY],
        [L.rShaft * 1.08, L.collarY + 0.012 * S],
        [0, L.collarY + 0.012 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_shaft_barrel', shaftGeo, matBrass)));
    shaftGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rShaft * 1.24, L.gripBotY],
        [L.rShaft * 1.30, (L.gripBotY + L.gripTopY) * 0.5],
        [L.rShaft * 1.24, L.gripTopY],
        [0, L.gripTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('key_grip_leather', gripGeo, matLeather)));
    gripGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.007 * S],
        [L.rShaft * 1.34, -0.007 * S],
        [L.rShaft * 1.44, 0],
        [L.rShaft * 1.34, 0.007 * S],
        [0, 0.007 * S]
    ], 14));
    const ferruleBot = makeMesh('key_grip_ferrule_bot', ferruleGeo, matTrim);
    ferruleBot.position.y = L.gripBotY;
    animGroup.add(ferruleBot);
    const ferruleTop = makeMesh('key_grip_ferrule_top', ferruleGeo, matTrim);
    ferruleTop.position.y = L.gripTopY;
    animGroup.add(ferruleTop);
    ferruleGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY - 0.008 * S],
        [L.rShaft * 1.32, L.collarY - 0.004 * S],
        [L.rCollar, L.collarY + L.collarH * 0.28],
        [L.rCollar * 0.78, L.collarY + L.collarH * 0.54],
        [L.rCollar * 1.08, L.collarY + L.collarH * 0.84],
        [L.rCollar * 0.88, L.collarY + L.collarH + 0.012 * S],
        [0, L.collarY + L.collarH + 0.012 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_neck_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    // 2. Primary Hero Bow: Quatrefoil Beveled Extrusion with 4 True Cutout Lobes
    const bowOuterPts = [];
    const bowSegs = 32;
    for (let i = 0; i < bowSegs; i++) {
        const ang = (i / bowSegs) * Math.PI * 2;
        const rad = L.rBow * (1.0 + 0.14 * Math.cos(4 * ang));
        bowOuterPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const bowHoles = [];
    const rHoleCenter = L.rBow * 0.67;
    const rHole = L.rBow * 0.175;
    for (let h = 0; h < 4; h++) {
        const hAng = h * Math.PI * 0.5;
        const cx = Math.cos(hAng) * rHoleCenter;
        const cy = Math.sin(hAng) * rHoleCenter;
        const holePts = [];
        for (let k = 0; k < 10; k++) {
            const a = -(k / 10) * Math.PI * 2;
            holePts.push([cx + Math.cos(a) * rHole, cy + Math.sin(a) * rHole]);
        }
        bowHoles.push(holePts);
    }

    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowOuterPts, L.bowD, L.bowBevel, {
        axis: 'z',
        bevelSegments: 2,
        holes: bowHoles
    }));
    const bowMesh = markNamedPart(makeMesh('key_bow_frame', bowGeo, matBrass));
    bowMesh.position.set(0, L.bowCenterY, 0);
    animGroup.add(bowMesh);
    bowGeo.dispose();

    // Front & Back Medallion Bezels + Articulated Energy Core Gem
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.82, 0],
        [L.rMedallion, 0],
        [L.rMedallion * 0.96, 0.011 * S],
        [L.rGem * 0.88, 0.013 * S],
        [L.rGem * 0.82, 0.004 * S]
    ], 16));
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const bezel = makeMesh(`key_medallion_ring_${tag}`, bezelGeo, matTrim);
        bezel.position.set(0, L.bowCenterY, zSign * (L.bowD * 0.5 - 0.002 * S));
        bezel.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(1.0, 1.12, 0.88);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    corePivot.add(markNamedPart(makeMesh('key_core_gem', gemGeo, matGem)));
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rx = Math.cos(ang) * L.rBow * 0.66;
        const ry = L.bowCenterY + Math.sin(ang) * L.rBow * 0.66;
        for (const [sideTag, zSign] of [['f', 1], ['b', -1]]) {
            const rv = makeMesh(`key_bow_rivet_${i + 1}_${sideTag}`, rivetGeo, matTrim);
            rv.position.set(rx, ry, zSign * (L.bowD * 0.5 + 0.0025 * S));
            animGroup.add(rv);
        }
    }

    // 3. Multi-Tooth Warded Key Bit (+X) with Dual-Face Spine & Rivets
    const bx0 = L.rShaft * 0.55;
    const bx1 = L.rShaft + L.bitW;
    const bitPts = [
        [bx0, L.bitBotY],
        [bx1, L.bitBotY],
        [bx1, L.bitBotY + 0.026 * S],
        [bx1 - 0.032 * S, L.bitBotY + 0.026 * S],
        [bx1 - 0.032 * S, L.bitBotY + 0.044 * S],
        [bx1 - 0.012 * S, L.bitBotY + 0.044 * S],
        [bx1 - 0.012 * S, L.bitBotY + 0.068 * S],
        [bx1 - 0.044 * S, L.bitBotY + 0.068 * S],
        [bx1 - 0.044 * S, L.bitTopY - 0.024 * S],
        [bx1, L.bitTopY - 0.024 * S],
        [bx1, L.bitTopY],
        [bx0, L.bitTopY]
    ];
    const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.bitD, 0.0028 * S, {
        axis: 'z',
        bevelSegments: 2
    }));
    animGroup.add(markNamedPart(makeMesh('key_bit_blade', bitGeo, matBrass)));
    bitGeo.dispose();

    const spineW = 0.026 * S;
    const spineH = (L.bitTopY - L.bitBotY) * 0.82;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW, spineH, 0.007 * S, 0.0025 * S, 2, 2.3));
    for (const [sTag, zSign] of [['front', 1], ['back', -1]]) {
        const sp = makeMesh(`key_bit_spine_${sTag}`, spineGeo, matTrim);
        sp.position.set(L.rShaft + 0.022 * S, (L.bitBotY + L.bitTopY) * 0.5, zSign * (L.bitD * 0.5 + 0.0025 * S));
        animGroup.add(sp);
    }
    spineGeo.dispose();

    for (const [ri, ry] of [[1, L.bitBotY + 0.018 * S], [2, L.bitTopY - 0.018 * S]]) {
        for (const [sTag, zSign] of [['f', 1], ['b', -1]]) {
            const br = makeMesh(`key_bit_rivet_${ri}_${sTag}`, rivetGeo, matBrass);
            br.position.set(L.rShaft + 0.022 * S, ry, zSign * (L.bitD * 0.5 + 0.006 * S));
            animGroup.add(br);
        }
    }
    rivetGeo.dispose();

    // 4. Optional Structure Knob 1: Ornate Crown Finial, Collar Scrolls & Counter-Spur
    if (hasOrnateFiligree) {
        const crownBaseY = L.bowCenterY + L.rBow * 1.06;
        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownBaseY - 0.010 * S],
            [0.022 * S, crownBaseY - 0.006 * S],
            [0.014 * S, crownBaseY + 0.010 * S],
            [0.020 * S, crownBaseY + 0.022 * S],
            [0.009 * S, crownBaseY + 0.036 * S],
            [0, crownBaseY + 0.042 * S]
        ], 12));
        animGroup.add(markNamedPart(makeMesh('key_crown_finial', crownGeo, matBrass)));
        crownGeo.dispose();

        for (const [sTag, xSign] of [['l', 1], ['r', -1]]) {
            const scrollPts = [
                [xSign * L.rCollar * 0.85, L.collarY + L.collarH * 0.45, 0],
                [xSign * L.rBow * 0.55, L.collarY + L.collarH * 0.72, 0],
                [xSign * L.rBow * 0.74, L.bowCenterY - L.rBow * 0.58, 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.0075 * S, 0.0065 * S, 0.0055 * S], 10, 6);
            animGroup.add(makeMesh(`key_collar_scroll_${sTag}`, scrollGeo, matTrim));
            scrollGeo.dispose();
        }

        const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const spur = makeMesh('key_counter_spur', spurGeo, matTrim);
        spur.position.set(-(L.rShaft + 0.008 * S), (L.bitBotY + L.bitTopY) * 0.5, 0);
        animGroup.add(spur);
        spurGeo.dispose();

        const wardBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.048 * S, 0.012 * S, 0.003 * S, 2, 2.3));
        const wardBar = makeMesh('key_bit_ward_bar', wardBarGeo, matTrim);
        wardBar.position.set(L.rShaft + L.bitW * 0.68, (L.bitBotY + L.bitTopY) * 0.5, 0);
        animGroup.add(wardBar);
        wardBarGeo.dispose();
    }

    // 5. Optional Structure Knob 2: Brass Keyring + Skinned Leather Cord + Engraved Guild Tag
    if (hasLeatherFob) {
        const eyeX = -(L.rBow * 1.09);
        const eyeY = L.bowCenterY;
        const eyeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [0.013 * S, -0.008 * S],
            [0.015 * S, 0],
            [0.013 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 12));
        const eyeMesh = makeMesh('key_fob_eyelet', eyeGeo, matBrass);
        eyeMesh.position.set(eyeX, eyeY, 0);
        eyeMesh.rotation.z = Math.PI * 0.5;
        animGroup.add(eyeMesh);
        eyeGeo.dispose();

        const ringPts = [];
        const rJump = 0.019 * S;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ringPts.push([eyeX - 0.014 * S + Math.cos(a) * rJump, eyeY - 0.006 * S + Math.sin(a) * rJump, 0]);
        }
        const jumpGeo = makeTaperedTube(ringPts, 0.0038 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh('key_fob_jump_ring', jumpGeo, matBrass));
        jumpGeo.dispose();

        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [eyeX - 0.020 * S, eyeY - 0.022 * S, 0], {
            role: 'tassel_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-20, 20] }
        });
        const cordPts = [
            [0, 0, 0],
            [-0.008 * S, -0.028 * S, 0.002 * S],
            [-0.010 * S, -0.056 * S, 0.004 * S],
            [-0.006 * S, -0.082 * S, 0.002 * S]
        ];
        const cordRig = makeSkinnedTube('key_fob_cord', cordPts, 0.0052 * S, matLeather, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            profile: 'strap',
            aspect: 0.65
        });

        const tagW = 0.044 * S;
        const tagH = 0.058 * S;
        const tagD = 0.009 * S;
        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.0035 * S, 2, 2.3));
        const tagMesh = markNamedPart(makeMesh('key_fob_tag', tagGeo, matLeather));
        tagMesh.position.set(
            cordRig.tipLocalPos[0],
            cordRig.tipLocalPos[1] - tagH * 0.42,
            cordRig.tipLocalPos[2]
        );
        cordRig.tipBone.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('key_fob_tag_decal_front', tagMesh, matTagDecal, [tagW * 0.82, tagH * 0.80], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: cordRig.tipBone
        });
        mountSurfaceDecal('key_fob_tag_decal_back', tagMesh, matTagDecal, [tagW * 0.82, tagH * 0.80], {
            face: '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: cordRig.tipBone
        });
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_key_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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