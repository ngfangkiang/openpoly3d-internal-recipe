// Asset: tribal_hut_frame | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi tribal hut timber frame on an earthen plinth with lashed rafters, partial thatch, and hearth totem.
// Static diorama architecture with 360-degree construction detail and warm night ember/lantern accents.

export const meta = {
    id: 'tribal_hut_frame',
    name: 'Tribal Hut Frame',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_embers', 'equippable_sockets'],
    sceneTags: ['tribal', 'hut', 'frame', 'savanna', 'shelter', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'acacia_ochre', options: ['acacia_ochre', 'bamboo_jade', 'charred_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hutRadius: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        roofCoverage: { type: 'select', group: 'structure', default: 'partial_thatch', options: ['bare_frame', 'partial_thatch', 'woven_canopy'] },
        hasHearthAndTotem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Acacia Ochre Frame',
            values: { colorway: 'acacia_ochre', accentColor: '', hutRadius: 2.1, roofCoverage: 'partial_thatch', hasHearthAndTotem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Skeleton',
            values: { colorway: 'acacia_ochre', accentColor: '', hutRadius: 1.7, roofCoverage: 'bare_frame', hasHearthAndTotem: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Woven Lodge',
            values: { colorway: 'bamboo_jade', accentColor: '', hutRadius: 2.5, roofCoverage: 'woven_canopy', hasHearthAndTotem: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Lit Camp',
            values: { colorway: 'charred_ember', accentColor: '#FF9E2C', hutRadius: 2.3, roofCoverage: 'partial_thatch', hasHearthAndTotem: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bamboo Skeleton',
            values: { colorway: 'bamboo_jade', accentColor: '#FF9E2C', hutRadius: 2.3, roofCoverage: 'bare_frame', hasHearthAndTotem: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['savanna_campfire_ring', 'tribal_totem_pillar', 'woven_reed_basket_set', 'acacia_shade_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['acacia_ochre', 'bamboo_jade', 'charred_ember'], 'acacia_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hutRadius = clamp(options.hutRadius, 1.7, 2.5, 2.1);
    const roofCoverage = pick(options.roofCoverage, ['bare_frame', 'partial_thatch', 'woven_canopy'], 'partial_thatch');
    const hasHearthAndTotem = options.hasHearthAndTotem !== undefined ? Boolean(options.hasHearthAndTotem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hutRadius, roofCoverage, hasHearthAndTotem, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        acacia_ochre: {
            earth: '#C48A5A', clay: '#B57449', stone: '#7C7A76',
            timber: '#946239', timberDark: '#5E3A1E', rope: '#D9BC8C',
            thatch: '#D8B46C', foliage: '#6D9B44', brass: '#D4A24C', glow: '#FF9E2C'
        },
        bamboo_jade: {
            earth: '#B88C62', clay: '#A67852', stone: '#757E7A',
            timber: '#8A8C4A', timberDark: '#4F562C', rope: '#E0CBA0',
            thatch: '#C9B86B', foliage: '#4E9448', brass: '#D6AC52', glow: '#FFBE42'
        },
        charred_ember: {
            earth: '#9E7052', clay: '#8C5B40', stone: '#5F636B',
            timber: '#6B4832', timberDark: '#3E281C', rope: '#C8A87A',
            thatch: '#B89458', foliage: '#5D8040', brass: '#C99044', glow: '#FF7B29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.acacia_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rHut = hutRadius * S;
    const plinthH = 0.24 * S;
    const floorTopY = plinthH + 0.05 * S;
    const postH = 2.05 * S;
    const ringY = floorTopY + postH - 0.04 * S;
    const roofH = 1.95 * S;
    const crownY = ringY + roofH;

    const L = strictLayout({
        S,
        rHut,
        rPlinth: (hutRadius + 0.92) * S,
        plinthH,
        floorTopY,
        curbH: 0.48 * S,
        curbThick: 0.26 * S,
        postH,
        rPost: 0.095 * S,
        ringY,
        rRingTube: 0.085 * S,
        roofH,
        crownY,
        rCrown: 0.42 * S,
        rRafter: 0.068 * S,
        rPurlin: 0.046 * S,
        rShield: 0.30 * S,
        rHearth: 0.56 * S,
        postCount: 8,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matEarth = makeMat('mat_hut_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matClay = makeMat('mat_hut_clay', 'primary_surface', {
        color: pal.clay, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStone = makeMat('mat_hut_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matTimberDark = makeMat('mat_hut_timber_dark', 'secondary_trim', {
        color: pal.timberDark, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matRope = makeMat('mat_hut_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.01, microKind: 'woven_basket'
    });
    const matThatch = makeMat('mat_hut_thatch', 'primary_surface', {
        color: pal.thatch, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matFoliage = makeMat('mat_hut_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_hut_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.acacia_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_earth) matByName.mat_hut_earth.color.set(p.earth);
        if (matByName.mat_hut_clay) matByName.mat_hut_clay.color.set(p.clay);
        if (matByName.mat_hut_stone) matByName.mat_hut_stone.color.set(p.stone);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_timber_dark) matByName.mat_hut_timber_dark.color.set(p.timberDark);
        if (matByName.mat_hut_rope) matByName.mat_hut_rope.color.set(p.rope);
        if (matByName.mat_hut_thatch) matByName.mat_hut_thatch.color.set(p.thatch);
        if (matByName.mat_hut_foliage) matByName.mat_hut_foliage.color.set(p.foliage);
        if (matByName.mat_hut_brass) matByName.mat_hut_brass.color.set(p.brass);
        if (matByName.mat_hut_ember) {
            matByName.mat_hut_ember.color.set(g);
            setDayEmissive(matByName.mat_hut_ember, g, 0.26);
            setNightEmissive(matByName.mat_hut_ember, g, 1.55);
        }
    });

    // 1. Stepped Savanna Earth Plinth & Inner Beaten-Clay Pad
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.97, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.96, L.plinthH * 0.85],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('hut_plinth_base', makeLatheProfile(plinthProfile, lodSeg(24, 14)), matEarth));
    animGroup.add(plinthMesh);

    const rInnerPad = L.rHut + 0.16 * S;
    const padProfile = [
        [0, L.plinthH - 0.01 * S],
        [rInnerPad, L.plinthH - 0.01 * S],
        [rInnerPad * 0.97, L.floorTopY],
        [0, L.floorTopY]
    ];
    const floorPad = markNamedPart(makeMesh('hut_floor_pad', makeLatheProfile(padProfile, lodSeg(20, 12)), matClay));
    animGroup.add(floorPad);

    // 2. Circular Layout Angles (8 Posts: bay 0 straddles +Z doorway at +/-22.5 deg)
    const postAngles = [];
    for (let i = 0; i < L.postCount; i++) {
        postAngles.push((i + 0.5) * (Math.PI * 2 / L.postCount));
    }

    // 3. Low Adobe-Mud Curb Wall Segments (skip front +Z doorway bay i=0)
    const chordLen = 2 * L.rHut * Math.sin(Math.PI / L.postCount);
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(chordLen * 0.94, L.curbH, L.curbThick, 0.05 * S, 2, 2.4, 0.90));
    for (let i = 0; i < L.postCount; i++) {
        const a0 = postAngles[i];
        const a1 = postAngles[(i + 1) % L.postCount];
        let aMid = (a0 + a1) * 0.5;
        if (i === L.postCount - 1) aMid = 0;
        if (Math.abs(Math.sin(aMid)) < 0.01 && Math.cos(aMid) > 0.9) continue;
        const rCurb = L.rHut * Math.cos(Math.PI / L.postCount);
        const curb = makeMesh(`hut_curb_wall_${i + 1}`, curbGeo, matClay);
        curb.position.set(Math.sin(aMid) * rCurb, L.floorTopY + L.curbH * 0.5 - 0.03 * S, Math.cos(aMid) * rCurb);
        curb.rotation.y = aMid;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // Front Entry Stepping Stone (clamped strictly inside rPlinth)
    const entryStepZ = Math.min(L.rHut + 0.34 * S, L.rPlinth - 0.42 * S);
    const entryStep = markNamedPart(makeMesh('hut_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.14 * S, 0.52 * S, 0.04 * S, 2, 2.45)), matStone));
    entryStep.position.set(0, L.plinthH + 0.05 * S, entryStepZ);
    animGroup.add(entryStep);

    // 4. Main Timber Upright Posts + Chunky Rope Lashings
    const postTopPts = [];
    const lashingProfile = [
        [0, -0.09 * S],
        [L.rPost * 1.48, -0.08 * S],
        [L.rPost * 1.62, 0],
        [L.rPost * 1.48, 0.08 * S],
        [0, 0.09 * S]
    ];
    const lashingGeo = makeLatheProfile(lashingProfile, lodSeg(12, 8));

    for (let i = 0; i < L.postCount; i++) {
        const ang = postAngles[i];
        const isDoorPost = (i === 0 || i === L.postCount - 1);
        const tiltJitter = isDoorPost ? 0 : (rand() - 0.5) * 0.04 * S;
        const xBot = Math.sin(ang) * L.rHut;
        const zBot = Math.cos(ang) * L.rHut;
        const xTop = Math.sin(ang) * (L.rHut * 0.94) + Math.cos(ang) * tiltJitter;
        const zTop = Math.cos(ang) * (L.rHut * 0.94) - Math.sin(ang) * tiltJitter;
        const yBot = L.floorTopY - 0.05 * S;
        const yTop = L.ringY + 0.06 * S;
        postTopPts.push([xTop, L.ringY, zTop]);

        const postPts = [
            [xBot, yBot, zBot],
            [(xBot + xTop) * 0.5 + Math.sin(ang) * 0.03 * S, (yBot + yTop) * 0.5, (zBot + zTop) * 0.5 + Math.cos(ang) * 0.03 * S],
            [xTop, yTop, zTop]
        ];
        const rBase = isDoorPost ? L.rPost * 1.22 : L.rPost * 1.08;
        const rTip = isDoorPost ? L.rPost * 1.04 : L.rPost * 0.88;
        const postGeo = makeTaperedTube(postPts, [rBase, (rBase + rTip) * 0.5, rTip], lodSeg(8, 6), lodSeg(8, 6));
        const postMesh = makeMesh(`hut_post_${i + 1}`, postGeo, isDoorPost ? matTimberDark : matTimber);
        if (isDoorPost) markNamedPart(postMesh);
        animGroup.add(postMesh);

        const lash = makeMesh(`hut_post_lashing_${i + 1}`, lashingGeo, matRope);
        lash.position.set(xTop, L.ringY, zTop);
        animGroup.add(lash);
    }
    lashingGeo.dispose();

    // 5. Circular Top Wall-Plate Ring Beam
    const ringPts = [];
    const ringSegs = 24;
    for (let k = 0; k < ringSegs; k++) {
        const a = (k / ringSegs) * Math.PI * 2;
        ringPts.push([Math.sin(a) * L.rHut * 0.94, L.ringY, Math.cos(a) * L.rHut * 0.94]);
    }
    const ringBeam = markNamedPart(makeMesh('hut_ring_beam', makeTaperedTube(ringPts, L.rRingTube, lodSeg(24, 16), lodSeg(8, 6), { closed: true }), matTimberDark));
    animGroup.add(ringBeam);

    // 6. Conical Bowed Roof Rafters & Helper for Exact Surface Radius
    const evalRafterPos = (ang, u) => {
        const rStart = L.rHut * 1.08;
        const rEnd = L.rCrown * 0.96;
        const bow = Math.sin(u * Math.PI) * 0.16 * S;
        const r = rStart + (rEnd - rStart) * u + bow;
        const y = (L.ringY - 0.14 * S) + (L.crownY - (L.ringY - 0.14 * S)) * u + Math.sin(u * Math.PI) * 0.14 * S;
        return [Math.sin(ang) * r, y, Math.cos(ang) * r, r];
    };

    for (let i = 0; i < L.postCount; i++) {
        const ang = postAngles[i];
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const [rx, ry, rz] = evalRafterPos(ang, u);
            pts.push([rx, ry, rz]);
        }
        const rafterGeo = makeTaperedTube(pts, [L.rRafter * 1.12, L.rRafter * 0.95, L.rRafter * 0.78], lodSeg(10, 6), lodSeg(7, 6));
        const rafter = makeMesh(`hut_rafter_${i + 1}`, rafterGeo, matTimber);
        if (i === 0) markNamedPart(rafter);
        animGroup.add(rafter);
    }

    // 7. Two Horizontal Purlin Rings Hugging Rafter Outer Skin
    for (const [pi, uVal] of [[1, 0.34], [2, 0.68]]) {
        const [, py, , rAtU] = evalRafterPos(0, uVal);
        const rPurlinRing = rAtU + L.rRafter * 0.58;
        const pPts = [];
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            pPts.push([Math.sin(a) * rPurlinRing, py, Math.cos(a) * rPurlinRing]);
        }
        const purlin = makeMesh(`hut_purlin_ring_${pi}`, makeTaperedTube(pPts, L.rPurlin, lodSeg(20, 14), lodSeg(7, 6), { closed: true }), matTimber);
        animGroup.add(purlin);
    }

    // 8. Apex Crown Oculus Ring, Rope Binding & Tribal Finial Pole
    const crownPts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        crownPts.push([Math.sin(a) * L.rCrown, L.crownY, Math.cos(a) * L.rCrown]);
    }
    const crownRing = markNamedPart(makeMesh('hut_crown_ring', makeTaperedTube(crownPts, 0.088 * S, lodSeg(16, 12), lodSeg(8, 6), { closed: true }), matTimberDark));
    animGroup.add(crownRing);

    const crownRope = makeMesh('hut_crown_lashing', makeLatheProfile([
        [0, L.crownY - 0.09 * S],
        [L.rCrown * 0.86, L.crownY - 0.07 * S],
        [L.rCrown * 0.96, L.crownY + 0.02 * S],
        [L.rCrown * 0.72, L.crownY + 0.14 * S],
        [0, L.crownY + 0.16 * S]
    ], lodSeg(14, 10)), matRope);
    animGroup.add(crownRope);

    const finialGeo = makeLatheProfile([
        [0, L.crownY + 0.10 * S],
        [0.09 * S, L.crownY + 0.14 * S],
        [0.055 * S, L.crownY + 0.54 * S],
        [0.12 * S, L.crownY + 0.64 * S],
        [0.04 * S, L.crownY + 0.84 * S],
        [0, L.crownY + 0.88 * S]
    ], lodSeg(12, 8));
    const apexFinial = markNamedPart(makeMesh('hut_apex_finial', finialGeo, matTimberDark));
    animGroup.add(apexFinial);

    const finialRing = makeMesh('hut_apex_brass_ring', makeLatheProfile([
        [0, L.crownY + 0.56 * S],
        [0.135 * S, L.crownY + 0.60 * S],
        [0.135 * S, L.crownY + 0.66 * S],
        [0, L.crownY + 0.68 * S]
    ], lodSeg(12, 8)), matBrass);
    animGroup.add(finialRing);

    // 9. Front Entry Portal Lintel, Knee Braces & Tribal Sunburst Shield Decal
    const doorPostL = postTopPts[0];
    const doorPostR = postTopPts[L.postCount - 1];
    const doorSpanX = Math.abs(doorPostL[0] - doorPostR[0]);
    const lintelY = L.floorTopY + L.postH * 0.86;
    const lintelZ = doorPostL[2] + 0.05 * S;

    const lintelBeam = markNamedPart(makeMesh('hut_entry_lintel', bakeConvexEdgeHighlight(makeRoundedBox(doorSpanX + 0.44 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.45)), matTimberDark));
    lintelBeam.position.set(0, lintelY, lintelZ);
    animGroup.add(lintelBeam);

    for (const sgn of [-1, 1]) {
        const px = sgn * (doorSpanX * 0.5);
        makeStrutBetween(
            `hut_entry_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, lintelY - 0.50 * S, lintelZ - 0.02 * S],
            [px - sgn * 0.40 * S, lintelY - 0.04 * S, lintelZ - 0.02 * S],
            0.046 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const rShieldFlat = L.rShield * 0.88;
    const shieldGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rShield * 0.92, -0.04 * S],
        [L.rShield, 0],
        [rShieldFlat, 0.05 * S],
        [0, 0.05 * S]
    ], lodSeg(18, 12));
    shieldGeo.rotateX(Math.PI * 0.5);
    const shieldMesh = markNamedPart(makeMesh('hut_tribal_shield', shieldGeo, matTimberDark));
    shieldMesh.position.set(0, lintelY + 0.04 * S, lintelZ + 0.14 * S);
    animGroup.add(shieldMesh);

    const shieldDecalMat = makeCanvasDecal('mat_hut_shield_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.timberDark, primaryColor: '#E8B84E', accentColor: '#C84B31'
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('hut_shield_motif_decal', shieldMesh, shieldDecalMat, [rShieldFlat * 1.72, rShieldFlat * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 10. Diagonal Structural Cross-Braces on Side & Back Bays (360-deg Silhouette)
    const braceBays = [1, 3, 4, 6];
    for (const [bi, bayIdx] of braceBays.entries()) {
        const pA = postTopPts[bayIdx];
        const pB = postTopPts[(bayIdx + 1) % L.postCount];
        const aA = postAngles[bayIdx];
        const botA = [Math.sin(aA) * L.rHut, L.floorTopY + L.curbH - 0.04 * S, Math.cos(aA) * L.rHut];
        makeStrutBetween(`hut_cross_brace_${bi + 1}`, botA, [pB[0], L.ringY - 0.08 * S, pB[2]], 0.042 * S, matTimber, {
            parent: animGroup, embed: 0.03 * S
        });
    }

    // 11. Structure Knob: Roof Thatch Coverage & Woven Wattle Wall Panels
    if (roofCoverage !== 'bare_frame') {
        const thatchBays = roofCoverage === 'woven_canopy' ? [0, 1, 2, 3, 4, 5, 6, 7] : [2, 3, 4, 5];
        for (const [ti, bayIdx] of thatchBays.entries()) {
            const a0 = postAngles[bayIdx];
            const a1 = postAngles[(bayIdx + 1) % L.postCount];
            let aMid = (a0 + a1) * 0.5;
            if (bayIdx === L.postCount - 1) aMid = 0;

            const [, yLo, , rLo] = evalRafterPos(aMid, 0.10);
            const [, yHi, , rHi] = evalRafterPos(aMid, roofCoverage === 'woven_canopy' ? 0.84 : 0.66);
            const slopeLen = Math.hypot(rLo - rHi, yHi - yLo);
            const pitchAngle = Math.atan2(rLo - rHi, yHi - yLo);
            const rMid = (rLo + rHi) * 0.5 + L.rRafter * 0.95 + (ti % 2) * 0.012 * S;
            const yMid = (yLo + yHi) * 0.5;
            const panelW = 2 * rMid * Math.sin(Math.PI / L.postCount) * 1.06;

            const thatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, slopeLen, 0.11 * S, 0.035 * S, 2, 2.35, 0.54));
            const thatchPanel = makeMesh(`hut_thatch_panel_${ti + 1}`, thatchGeo, matThatch);
            thatchPanel.position.set(Math.sin(aMid) * rMid, yMid, Math.cos(aMid) * rMid);
            thatchPanel.rotation.order = 'YXZ';
            thatchPanel.rotation.y = aMid;
            thatchPanel.rotation.x = -pitchAngle;
            if (ti === 0) markNamedPart(thatchPanel);
            animGroup.add(thatchPanel);
        }

        const wattleBays = roofCoverage === 'woven_canopy' ? [1, 2, 3, 4, 5, 6] : [2, 3, 4];
        const wattleGeo = bakeConvexEdgeHighlight(makeRoundedBox(chordLen * 0.88, L.postH * 0.56, 0.09 * S, 0.025 * S, 2, 2.45));
        for (const [wi, bayIdx] of wattleBays.entries()) {
            const a0 = postAngles[bayIdx];
            const a1 = postAngles[(bayIdx + 1) % L.postCount];
            const aMid = (a0 + a1) * 0.5;
            const rWall = L.rHut * Math.cos(Math.PI / L.postCount) * 0.97;
            const wattle = makeMesh(`hut_wattle_panel_${wi + 1}`, wattleGeo, matThatch);
            wattle.position.set(Math.sin(aMid) * rWall, L.floorTopY + L.curbH + L.postH * 0.26, Math.cos(aMid) * rWall);
            wattle.rotation.y = aMid;
            animGroup.add(wattle);
        }
        wattleGeo.dispose();
    }

    // 12. Grounded Savanna Shrub Tufts (clamped inside plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.15 });
    for (const [bi, angDeg] of [[1, 145], [2, -135]]) {
        const rad = (angDeg * Math.PI) / 180;
        const rBush = Math.min(L.rHut + 0.42 * S, L.rPlinth - 0.44 * S);
        const bush = makeMesh(`hut_savanna_tuft_${bi}`, bushGeo, matFoliage);
        bush.position.set(Math.sin(rad) * rBush, L.plinthH + 0.16 * S, Math.cos(rad) * rBush);
        bush.rotation.y = rad;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 13. Structure Knob: Hero Asymmetric Hearth Firepit, Carved Totem Pole, Log Pile & Hanging Lantern
    if (hasHearthAndTotem) {
        // Central Hearth Stone Ring + Glowing Ember Bed + Crossed Logs
        const hearthStoneCount = 8;
        const hStoneGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.05 });
        for (let k = 0; k < hearthStoneCount; k++) {
            const a = (k / hearthStoneCount) * Math.PI * 2;
            const st = makeMesh(`hut_hearth_stone_${k + 1}`, hStoneGeo, matStone);
            st.position.set(Math.sin(a) * L.rHearth, L.floorTopY + 0.08 * S, Math.cos(a) * L.rHearth);
            st.rotation.y = a;
            animGroup.add(st);
        }
        hStoneGeo.dispose();

        const emberBed = markNamedPart(makeMesh('hut_hearth_embers', makeLatheProfile([
            [0, L.floorTopY - 0.01 * S],
            [L.rHearth * 0.82, L.floorTopY - 0.01 * S],
            [L.rHearth * 0.66, L.floorTopY + 0.10 * S],
            [0, L.floorTopY + 0.14 * S]
        ], lodSeg(14, 10)), matEmber, false));
        animGroup.add(emberBed);

        for (let li = 0; li < 3; li++) {
            const a = (li / 3) * Math.PI * 2 + 0.35;
            makeStrutBetween(
                `hut_firewood_${li + 1}`,
                [Math.sin(a) * L.rHearth * 0.62, L.floorTopY + 0.06 * S, Math.cos(a) * L.rHearth * 0.62],
                [-Math.sin(a) * L.rHearth * 0.18, L.floorTopY + 0.30 * S, -Math.cos(a) * L.rHearth * 0.18],
                0.048 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Hero Asymmetric Carved Tribal Totem Pole (Front-Left, strictly clamped inside plinth)
        const totemAng = 0.62;
        const rTotem = Math.min(L.rHut + 0.44 * S, L.rPlinth - 0.40 * S);
        const totemX = Math.sin(totemAng) * rTotem;
        const totemZ = Math.cos(totemAng) * rTotem;
        const totemH = 1.92 * S;

        const totemShaft = markNamedPart(makeMesh('hut_tribal_totem', makeLatheProfile([
            [0, L.plinthH - 0.02 * S],
            [0.19 * S, L.plinthH - 0.02 * S],
            [0.16 * S, L.plinthH + totemH * 0.35],
            [0.19 * S, L.plinthH + totemH * 0.55],
            [0.14 * S, L.plinthH + totemH * 0.80],
            [0.18 * S, L.plinthH + totemH * 0.94],
            [0, L.plinthH + totemH]
        ], lodSeg(14, 10)), matTimberDark));
        totemShaft.position.set(totemX, 0, totemZ);
        animGroup.add(totemShaft);

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.08 * S, 0.025 * S, 2, 2.45));
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`hut_totem_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matTimber);
            wing.position.set(totemX + sgn * 0.26 * S, L.plinthH + totemH * 0.72, totemZ);
            wing.rotation.z = sgn * 0.26;
            animGroup.add(wing);
        }
        wingGeo.dispose();

        const totemBand = makeMesh('hut_totem_brass_band', makeLatheProfile([
            [0, L.plinthH + totemH * 0.48],
            [0.195 * S, L.plinthH + totemH * 0.48],
            [0.195 * S, L.plinthH + totemH * 0.56],
            [0, L.plinthH + totemH * 0.56]
        ], lodSeg(12, 8)), matBrass);
        totemBand.position.set(totemX, 0, totemZ);
        animGroup.add(totemBand);

        // Stacked Spare Construction Logs (Front-Right, clamped inside plinth)
        const logAng = -0.78;
        const rLogs = Math.min(L.rHut + 0.42 * S, L.rPlinth - 0.46 * S);
        const logCx = Math.sin(logAng) * rLogs;
        const logCz = Math.cos(logAng) * rLogs;
        const spareLogGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.92 * S, 0.055 * S, 2, 2.2);
        for (const [li, dx, dy] of [[1, -0.09 * S, 0.07 * S], [2, 0.09 * S, 0.07 * S], [3, 0, 0.19 * S]]) {
            const logMesh = makeMesh(`hut_spare_log_${li}`, spareLogGeo, matTimber);
            logMesh.position.set(logCx + Math.cos(logAng) * dx, L.plinthH + dy, logCz - Math.sin(logAng) * dx);
            logMesh.rotation.y = logAng + 0.35;
            animGroup.add(logMesh);
        }
        spareLogGeo.dispose();

        // Hanging Woven Portal Lantern (Front-Right Door Post)
        const brkX = doorPostR[0];
        const brkY = lintelY + 0.04 * S;
        const brkZ = doorPostR[2];
        const lntX = brkX - 0.26 * S;
        const lntZ = brkZ + 0.34 * S;
        makeStrutBetween('hut_lantern_arm', [brkX, brkY, brkZ], [lntX, brkY + 0.06 * S, lntZ], 0.03 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('hut_lantern_chain', [lntX, brkY + 0.05 * S, lntZ], [lntX, brkY - 0.28 * S, lntZ], 0.014 * S, matRope, { parent: animGroup, embed: 0.02 * S });

        const lanternCap = makeMesh('hut_lantern_cap', makeLatheProfile([
            [0, brkY - 0.32 * S],
            [0.14 * S, brkY - 0.32 * S],
            [0.08 * S, brkY - 0.24 * S],
            [0, brkY - 0.23 * S]
        ], lodSeg(12, 8)), matBrass);
        lanternCap.position.set(lntX, 0, lntZ);
        const lanternCore = markNamedPart(makeMesh('hut_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.04 * S, 2, 2.3), matEmber, false));
        lanternCore.position.set(lntX, brkY - 0.43 * S, lntZ);
        const lanternBase = makeMesh('hut_lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matTimberDark);
        lanternBase.position.set(lntX, brkY - 0.56 * S, lntZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);
    }

    // 14. Standard Building Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.floorTopY, entryStepZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.crownY + 0.88 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addCollider({
        name: 'col_hut_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.ringY * 0.5, 0],
        halfExtents: [L.rPlinth * 0.92, L.ringY * 0.5, L.rPlinth * 0.92],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hut_roof',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.ringY + L.roofH * 0.5, 0],
        radius: L.rHut * 0.78,
        height: L.roofH * 0.72,
        axis: 'y',
        layer: 'architecture'
    });
    addAutoCollider(animGroup, { name: 'col_hut_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}