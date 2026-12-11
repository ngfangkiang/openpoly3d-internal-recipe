// Asset: card_bone_token | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi tabletop card-game bone token with recessed rune slate, 3D bone relief, and optional walnut display cradle.

export const meta = {
    id: 'card_bone_token',
    name: 'Card Bone Token',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_token', 'card_resource'],
    sceneTags: ['token', 'bone', 'card_game', 'boardgame', 'tabletop', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'ivory_classic', options: ['ivory_classic', 'gilded_relic', 'obsidian_curse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tokenThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        hasDisplayCradle: { type: 'boolean', group: 'structure', default: true },
        hasOrnateRim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Bone Token', values: { edition: 'ivory_classic', accentColor: '', tokenThickness: 1.0, hasDisplayCradle: true, hasOrnateRim: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Game Chip', values: { edition: 'ivory_classic', accentColor: '', tokenThickness: 0.75, hasDisplayCradle: false, hasOrnateRim: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Gilded Relic', values: { edition: 'gilded_relic', accentColor: '', tokenThickness: 1.35, hasDisplayCradle: true, hasOrnateRim: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Cursed Night Rune', values: { edition: 'obsidian_curse', accentColor: '#00E5FF', tokenThickness: 1.15, hasDisplayCradle: true, hasOrnateRim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Relic Coin', values: { edition: 'gilded_relic', accentColor: '#FF3B6B', tokenThickness: 0.90, hasDisplayCradle: false, hasOrnateRim: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['deckbuilder_card_stack', 'carved_bone_dice_set', 'tabletop_velvet_tray', 'brass_life_counter_dial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['ivory_classic', 'gilded_relic', 'obsidian_curse'], 'ivory_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tokenThickness = clamp(options.tokenThickness, 0.75, 1.35, 1.0);
    const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
    const hasOrnateRim = options.hasOrnateRim !== undefined ? Boolean(options.hasOrnateRim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ edition, accentColor, tokenThickness, hasDisplayCradle, hasOrnateRim, nightMode, scale: S });

    const rarityMap = { ivory_classic: 'rare', gilded_relic: 'legendary', obsidian_curse: 'epic' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[edition] || 'rare'
    });

    const PALETTES = {
        ivory_classic: {
            bone: '#EFE5CF',
            slate: '#2E3440',
            metal: '#D4A24C',
            wood: '#6E4726',
            felt: '#9E2A3B',
            rune: '#FF9E2C',
            ink: '#E6C27A'
        },
        gilded_relic: {
            bone: '#F8EED8',
            slate: '#3A1D29',
            metal: '#E8BE54',
            wood: '#5A321F',
            felt: '#2F5CA8',
            rune: '#FF3B6B',
            ink: '#FFE082'
        },
        obsidian_curse: {
            bone: '#D6DEE6',
            slate: '#1B212B',
            metal: '#6B7888',
            wood: '#3A3230',
            felt: '#276B62',
            rune: '#00E5FF',
            ink: '#7BE8FF'
        }
    };
    const pal = PALETTES[edition] || PALETTES.ivory_classic;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        tokenThickness,
        rToken: 0.155 * S,
        rBezelInner: 0.120 * S,
        rInlayInner: 0.106 * S,
        tokenD: 0.044 * S * tokenThickness,
        slabD: 0.032 * S * tokenThickness,
        bezelD: 0.015 * S,
        inlayD: 0.008 * S,
        cradleW: 0.340 * S,
        cradleH: 0.044 * S,
        cradleD: 0.140 * S,
        tokenCenterY: (hasDisplayCradle ? 0.044 * S + 0.130 * S : 0.146 * S),
        rShaft: 0.017 * S,
        boneHalfL: 0.064 * S,
        rKnuckle: 0.022 * S,
        rGem: 0.016 * S,
        rStud: 0.009 * S,
        rChip: 0.044 * S,
        chipH: 0.012 * S
    });

    const matBone = makeMat('mat_token_bone', 'primary_surface', {
        color: pal.bone,
        roughness: 0.44,
        metalness: 0.03,
        microKind: 'horn_bone',
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset
    });
    const matSlate = makeMat('mat_token_slate', 'stone_mineral', {
        color: pal.slate,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matMetal = makeMat('mat_token_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_token_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matFelt = makeMat('mat_token_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_token_rune', 'emissive_core', {
        color: runeHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_bone_front_ring', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const r0 = rOuter * (i % 2 === 0 ? 0.84 : 0.89);
            const r1 = rOuter * 0.99;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = runeHex;
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5) * Math.PI;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rOuter * 0.72, cy + Math.sin(a) * rOuter * 0.72, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.36, metalness: 0.24 });

    const decalBackMat = makeCanvasDecal('decal_bone_back_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.020;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const px = cx + Math.cos(a) * rOuter * 0.76;
            const py = cy + Math.sin(a) * rOuter * 0.76;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.ink;
        ctx.font = `bold ${Math.round(w * 0.12)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BONE', cx, cy - h * 0.21, w * 0.54);
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.fillText('+1', cx, cy + h * 0.23, w * 0.42);
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.38, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.ivory_classic;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_token_bone) matByName.mat_token_bone.color.set(p.bone);
        if (matByName.mat_token_slate) matByName.mat_token_slate.color.set(p.slate);
        if (matByName.mat_token_metal) matByName.mat_token_metal.color.set(p.metal);
        if (matByName.mat_token_wood) matByName.mat_token_wood.color.set(p.wood);
        if (matByName.mat_token_felt) matByName.mat_token_felt.color.set(p.felt);
        if (matByName.mat_token_rune) {
            matByName.mat_token_rune.color.set(g);
            setDayEmissive(matByName.mat_token_rune, g, 0.28);
            setNightEmissive(matByName.mat_token_rune, g, 1.45);
        }
    });

    const makeCoinPoly = (radius, sides, flatBottom = false) => {
        const pts = [];
        const yFloor = -radius * 0.92;
        for (let i = 0; i < sides; i++) {
            const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
            const px = Math.cos(a) * radius;
            let py = Math.sin(a) * radius;
            if (flatBottom && py < yFloor) py = yFloor;
            pts.push([px, py]);
        }
        return pts;
    };

    const tokenGroup = makeGroup('token_medallion_group');
    tokenGroup.position.set(0, L.tokenCenterY, 0);
    animGroup.add(tokenGroup);

    const slabPts = makeCoinPoly(L.rToken * 0.94, 12, true);
    const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.slabD, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    const slabMesh = markNamedPart(makeMesh('token_core_slab', slabGeo, matSlate));
    tokenGroup.add(slabMesh);
    slabGeo.dispose();

    const bezelOuterPts = makeCoinPoly(L.rToken, 12, true);
    const bezelInnerPts = makeCoinPoly(L.rBezelInner, 16, false).reverse();
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, L.bezelD, 0.004 * S, {
        axis: 'z', bevelSegments: 2, holes: [bezelInnerPts]
    }));
    const bezelZ = L.slabD * 0.5 + 0.002 * S;
    const bezelFront = markNamedPart(makeMesh('token_bezel_front', bezelGeo, matMetal));
    bezelFront.position.set(0, 0, bezelZ);
    tokenGroup.add(bezelFront);

    const bezelBack = makeMesh('token_bezel_back', bezelGeo, matMetal);
    bezelBack.position.set(0, 0, -bezelZ);
    tokenGroup.add(bezelBack);
    bezelGeo.dispose();

    const inlayOuterPts = makeCoinPoly(L.rBezelInner + 0.002 * S, 16, false);
    const inlayInnerPts = makeCoinPoly(L.rInlayInner, 16, false).reverse();
    const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(inlayOuterPts, L.inlayD, 0.002 * S, {
        axis: 'z', bevelSegments: 1, holes: [inlayInnerPts]
    }));
    const inlayZ = L.slabD * 0.5 + 0.001 * S;
    const inlayFront = makeMesh('token_inner_ring_front', inlayGeo, matBone);
    inlayFront.position.set(0, 0, inlayZ);
    tokenGroup.add(inlayFront);

    const inlayBack = makeMesh('token_inner_ring_back', inlayGeo, matBone);
    inlayBack.position.set(0, 0, -inlayZ);
    tokenGroup.add(inlayBack);
    inlayGeo.dispose();

    const decalDiam = L.rInlayInner * 1.88;
    mountSurfaceDecal('decal_front_ring', slabMesh, decalFrontMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: tokenGroup
    });
    mountSurfaceDecal('decal_back_crest', slabMesh, decalBackMat, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: tokenGroup
    });

    const boneReliefGroup = makeGroup('token_bone_relief');
    boneReliefGroup.position.set(0, 0, L.slabD * 0.5 + 0.011 * S);
    boneReliefGroup.rotation.z = 0.46;
    tokenGroup.add(boneReliefGroup);

    const shaftGeo = makeLatheProfile([
        [0, -L.boneHalfL],
        [L.rShaft * 1.28, -L.boneHalfL],
        [L.rShaft * 1.12, -L.boneHalfL * 0.65],
        [L.rShaft * 0.82, 0],
        [L.rShaft * 1.12, L.boneHalfL * 0.65],
        [L.rShaft * 1.28, L.boneHalfL],
        [0, L.boneHalfL]
    ], 14, [1.0, 1.0, 0.66]);
    const shaftMesh = markNamedPart(makeMesh('token_bone_shaft', shaftGeo, matBone));
    shaftMesh.rotation.z = -Math.PI * 0.5;
    boneReliefGroup.add(shaftMesh);
    shaftGeo.dispose();

    const knuckleGeo = makeSmoothBlob(L.rKnuckle, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.08, scaleY: 0.96, scaleZ: 0.70, seed: 17 });
    const knuckleCoords = [
        ['tl', -L.boneHalfL * 0.96, L.rKnuckle * 0.64],
        ['bl', -L.boneHalfL * 0.96, -L.rKnuckle * 0.64],
        ['tr', L.boneHalfL * 0.96, L.rKnuckle * 0.64],
        ['br', L.boneHalfL * 0.96, -L.rKnuckle * 0.64]
    ];
    for (const [kTag, kx, ky] of knuckleCoords) {
        const kn = makeMesh(`bone_knuckle_${kTag}`, knuckleGeo, matBone);
        kn.position.set(kx, ky, -0.002 * S);
        boneReliefGroup.add(kn);
    }
    knuckleGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.rShaft * 2.45, 0.024 * S, 0.005 * S, 2, 2.3));
    const strapMesh = makeMesh('bone_center_strap', strapGeo, matMetal);
    strapMesh.position.set(0, 0, 0.002 * S);
    boneReliefGroup.add(strapMesh);
    strapGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', boneReliefGroup, [0, 0, 0.015 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const rawGemGeo = makeLatheProfile([
        [0, -L.rGem * 0.45],
        [L.rGem * 0.95, 0],
        [L.rGem * 0.58, L.rGem * 0.58],
        [0, L.rGem * 0.66]
    ], 6);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo));
    const gemMesh = markNamedPart(makeMesh('bone_core_gem', gemGeo, matRune, false));
    gemMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.3));
    const backClasp = makeMesh('token_back_clasp', backClaspGeo, matMetal);
    backClasp.position.set(0, 0, -(L.slabD * 0.5 + 0.004 * S));
    tokenGroup.add(backClasp);
    backClaspGeo.dispose();

    const studGeo = makeSmoothBlob(L.rStud, { wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 1, scaleY: 1, scaleZ: 1, seed: 5 });
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        if (Math.sin(a) < -0.82) continue;
        const stud = makeMesh(`token_edge_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * (L.rToken * 0.96), Math.sin(a) * (L.rToken * 0.96), 0);
        tokenGroup.add(stud);
    }
    studGeo.dispose();

    if (hasOrnateRim) {
        const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, L.tokenD * 0.86, 0.008 * S, 2, 2.3, 0.84));
        const crownMesh = markNamedPart(makeMesh('token_top_crown', crownGeo, matMetal));
        crownMesh.position.set(0, L.rToken * 0.96, 0);
        tokenGroup.add(crownMesh);
        crownGeo.dispose();

        const crownGemRaw = makeLatheProfile([
            [0, -0.009 * S], [0.014 * S, 0], [0.008 * S, 0.012 * S], [0, 0.015 * S]
        ], 6);
        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(crownGemRaw));
        const crownGem = makeMesh('token_top_gem', crownGemGeo, matRune, false);
        crownGem.position.set(0, L.rToken * 1.04, 0);
        tokenGroup.add(crownGem);
        crownGemGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.038 * S, L.tokenD + 0.014 * S, 0.005 * S, 2, 2.2));
        const pipGeo = makeSmoothBlob(0.0065 * S, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, seed: 11 });
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const cx = Math.cos(a) * (L.rToken * 0.89);
            const cy = Math.sin(a) * (L.rToken * 0.89);
            const clasp = makeMesh(`token_rim_clasp_${i + 1}`, claspGeo, matMetal);
            clasp.position.set(cx, cy, 0);
            clasp.rotation.z = a - Math.PI * 0.5;
            tokenGroup.add(clasp);

            const pip = makeMesh(`token_rim_pip_${i + 1}`, pipGeo, matRune, false);
            pip.position.set(cx, cy, L.tokenD * 0.5 + 0.006 * S);
            tokenGroup.add(pip);
        }
        claspGeo.dispose();
        pipGeo.dispose();
    }

    if (hasDisplayCradle) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.009 * S, 2, 2.25, 0.92));
        const plinthMesh = markNamedPart(makeMesh('cradle_base_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, L.cradleH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const padGeo = makeRoundedBox(L.cradleW * 0.84, 0.012 * S, L.cradleD * 0.78, 0.004 * S, 2, 2.3);
        const padMesh = makeMesh('cradle_velvet_pad', padGeo, matFelt);
        padMesh.position.set(0, L.cradleH + 0.002 * S, 0);
        animGroup.add(padMesh);
        padGeo.dispose();

        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rToken * 1.12, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.3));
        const armFront = makeMesh('cradle_arm_front', armGeo, matMetal);
        armFront.position.set(0, L.cradleH + 0.012 * S, L.tokenD * 0.5 + 0.008 * S);
        animGroup.add(armFront);

        const armRear = makeMesh('cradle_arm_rear', armGeo, matMetal);
        armRear.position.set(0, L.cradleH + 0.012 * S, -(L.tokenD * 0.5 + 0.008 * S));
        animGroup.add(armRear);
        armGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.cradleH * 0.76, L.cradleD * 0.88, 0.005 * S, 2, 2.2));
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const corner = makeMesh(`cradle_corner_${sideTag}`, cornerGeo, matMetal);
            corner.position.set(sgn * (L.cradleW * 0.45), L.cradleH * 0.5, 0);
            animGroup.add(corner);
        }
        cornerGeo.dispose();

        const chipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rChip * 0.96, 0],
            [L.rChip, L.chipH * 0.25],
            [L.rChip, L.chipH * 0.75],
            [L.rChip * 0.92, L.chipH],
            [0, L.chipH]
        ], 14));
        const chip1 = markNamedPart(makeMesh('reserve_chip_1', chipGeo, matBone));
        chip1.position.set(L.cradleW * 0.34, L.cradleH + 0.005 * S, L.cradleD * 0.22);
        chip1.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(chip1);

        const chip2 = makeMesh('reserve_chip_2', chipGeo, matBone);
        chip2.position.set(L.cradleW * 0.32, L.cradleH + L.chipH + 0.004 * S, L.cradleD * 0.19);
        chip2.rotation.set(0.02, 0.35 + (rand() - 0.5) * 0.3, -0.02);
        animGroup.add(chip2);
        chipGeo.dispose();

        const miniBoneGeo = makeRoundedBox(L.rChip * 1.10, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.3);
        const miniBone = makeMesh('reserve_chip_bone', miniBoneGeo, matMetal);
        miniBone.position.set(L.cradleW * 0.32, L.cradleH + L.chipH * 2.0 + 0.006 * S, L.cradleD * 0.19);
        miniBone.rotation.y = 0.42;
        animGroup.add(miniBone);
        miniBoneGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.tokenCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bone_token_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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