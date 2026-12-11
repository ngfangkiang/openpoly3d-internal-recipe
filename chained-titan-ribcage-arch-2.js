// Asset: chained_titan_ribcage_arch | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Monumental volcanic bone-vault archway with forged iron shackles, catenary anchor chains, braziers & hanging ember censer.
// Strict static_diorama rig, walkable multi-box colliders, 5-tier PBR roughness ladder & 4-view heroic asymmetry.

export const meta = {
    id: 'chained_titan_ribcage_arch',
    name: 'Chained Titan Ribcage Arch',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['archway_portal', 'boss_gate', 'night_embers', 'equippable_sockets'],
    sceneTags: ['volcanic', 'lava', 'titan', 'ribcage', 'arch', 'bones', 'chains', 'ruin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ivory', options: ['obsidian_ivory', 'ash_charred', 'frost_marrow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.6, step: 0.3 },
        ribPairs: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBrazierAndChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Titan Gate', values: { colorway: 'obsidian_ivory', accentColor: '', archSpan: 5.6, ribPairs: 4, hasBrazierAndChains: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Charred Bone Arch', values: { colorway: 'ash_charred', accentColor: '', archSpan: 4.8, ribPairs: 3, hasBrazierAndChains: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Sovereign Vault', values: { colorway: 'obsidian_ivory', accentColor: '', archSpan: 6.6, ribPairs: 5, hasBrazierAndChains: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cinder Vigil Gate', values: { colorway: 'ash_charred', accentColor: '#FF5A1F', archSpan: 5.9, ribPairs: 4, hasBrazierAndChains: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Marrow Relic', values: { colorway: 'frost_marrow', accentColor: '#00E5FF', archSpan: 6.0, ribPairs: 5, hasBrazierAndChains: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_chain_anchor_pylon', 'obsidian_lava_brazier_altar', 'titan_skull_bridge_gate', 'molten_basalt_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeImplicitBlob, makeSubdividedSheet, makeLatheProfile, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ivory', 'ash_charred', 'frost_marrow'], 'obsidian_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 4.8, 6.6, 5.6);
    const ribPairs = clampInt(options.ribPairs, 3, 5, 4);
    const hasBrazierAndChains = options.hasBrazierAndChains !== undefined ? Boolean(options.hasBrazierAndChains) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, ribPairs, hasBrazierAndChains, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ivory: {
            basalt: '#2E323B', basaltDark: '#1E2128', bone: '#E8DFC8', boneDark: '#B5A68C',
            iron: '#3A414A', brass: '#D4A24C', cloth: '#9E2B2B', glow: '#FF6B2B'
        },
        ash_charred: {
            basalt: '#3A383C', basaltDark: '#232125', bone: '#C2B7A8', boneDark: '#7D7369',
            iron: '#2D323A', brass: '#B88446', cloth: '#5B2B3A', glow: '#FF5A1F'
        },
        frost_marrow: {
            basalt: '#3A4554', basaltDark: '#232B36', bone: '#E4ECF2', boneDark: '#9EB2C4',
            iron: '#435060', brass: '#B8C4D0', cloth: '#2B5B84', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ribPairs,
        hasBrazierAndChains: hasBrazierAndChains ? 1 : 0,
        spanW: archSpan * S,
        halfSpan: archSpan * 0.5 * S,
        archH: (4.35 + (archSpan - 5.6) * 0.28) * S,
        tunnelD: (2.75 + (ribPairs - 3) * 0.68) * S,
        plinthW: (archSpan + 1.85) * S,
        plinthH: 0.42 * S,
        plinthD: (3.85 + (ribPairs - 3) * 0.68) * S,
        tier2W: (archSpan + 1.25) * S,
        tier2H: 0.24 * S,
        tier2D: (3.35 + (ribPairs - 3) * 0.68) * S,
        deckY: 0.62 * S,
        rRibBase: 0.24 * S,
        rRibMid: 0.20 * S,
        rRibTip: 0.11 * S,
        rChain: 0.042 * S
    });

    const matBasalt = makeMat('mat_arch_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.54
    });
    const matBasaltDark = makeMat('mat_arch_basalt_dark', 'stone_mineral', {
        color: pal.basaltDark, roughness: 0.90, metalness: 0.04,
        microKind: 'stone', aoBottom: 0.48
    });
    const matBone = makeMat('mat_arch_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.54, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.62
    });
    const matBoneDark = makeMat('mat_arch_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.66, metalness: 0.03,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.58
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoBottom: 0.62
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_arch_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_arch_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_basalt) matByName.mat_arch_basalt.color.set(p.basalt);
        if (matByName.mat_arch_basalt_dark) matByName.mat_arch_basalt_dark.color.set(p.basaltDark);
        if (matByName.mat_arch_bone) matByName.mat_arch_bone.color.set(p.bone);
        if (matByName.mat_arch_bone_dark) matByName.mat_arch_bone_dark.color.set(p.boneDark);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_cloth) matByName.mat_arch_cloth.color.set(p.cloth);
        if (matByName.mat_arch_ember) {
            matByName.mat_arch_ember.color.set(g);
            setDayEmissive(matByName.mat_arch_ember, g, 0.35);
            setNightEmissive(matByName.mat_arch_ember, g, 1.65);
        }
    });

    // 1. Stepped Volcanic Basalt Plinth & Magma-Seamed Causeway
    const plinthBase = markNamedPart(makeMesh(
        'arch_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.4, 0.96)),
        matBasaltDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier2 = markNamedPart(makeMesh(
        'arch_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.08 * S, 2, 2.45, 0.96)),
        matBasalt
    ));
    plinthTier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.04 * S, 0);
    animGroup.add(plinthTier2);

    // Recessed volcanic ember fissures flanking the causeway
    const seamW = 0.18 * S;
    const seamGeo = makeRoundedBox(seamW, 0.04 * S, L.tier2D * 0.86, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const seam = makeMesh(`arch_magma_seam_${sgn > 0 ? 'l' : 'r'}`, seamGeo, matEmber, false);
        seam.position.set(sgn * (L.halfSpan * 0.42), L.deckY + 0.008 * S, 0);
        animGroup.add(seam);
    }
    seamGeo.dispose();

    // Chunky basalt stepping flagstones through the arch portal
    const slabCount = 4;
    const slabW = L.halfSpan * 0.72;
    const slabD = (L.tier2D * 0.84) / slabCount - 0.08 * S;
    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slabW, 0.09 * S, slabD, 0.025 * S, 1, 2.5));
    for (let si = 0; si < slabCount; si++) {
        const sz = -L.tier2D * 0.36 + (si / (slabCount - 1)) * (L.tier2D * 0.72);
        const slab = makeMesh(`arch_causeway_slab_${si + 1}`, slabGeo, matBasaltDark);
        slab.position.set((rand() - 0.5) * 0.05 * S, L.deckY + 0.032 * S, sz);
        slab.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(slab);
    }
    slabGeo.dispose();

    // Front volcanic threshold rune plaque (512px Canvas Decal)
    const matRunePlaque = makeCanvasDecal('mat_arch_rune_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.basaltDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.5);
        ctx2d.lineTo(w * 0.34, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.lineTo(w * 0.66, h * 0.24);
        ctx2d.lineTo(w * 0.84, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.34, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 192, roughness: 0.42, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('arch_threshold_rune_plaque', plinthBase, matRunePlaque, [1.55 * S, 0.30 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.015 * S, parent: animGroup
    });

    // 2. Sculpted Porous Volcanic Crags Anchoring the Rib Roots
    for (const sgn of [-1, 1]) {
        const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { pos: [0, 0.32 * S, 0], r: [0.68 * S, 0.48 * S, L.tunnelD * 0.48], k: 0.22 },
            { pos: [sgn * 0.26 * S, 0.68 * S, 0.28 * S], r: [0.46 * S, 0.54 * S, 0.58 * S], k: 0.20 },
            { pos: [sgn * 0.22 * S, 0.62 * S, -0.34 * S], r: [0.44 * S, 0.50 * S, 0.54 * S], k: 0.20 },
            { op: 'sub', pos: [-sgn * 0.36 * S, 0.78 * S, 0], r: 0.32 * S, k: 0.14 }
        ], { resolution: lodSeg(18, 14), noiseAmp: 0.035, noiseFreq: 2.6, seed: sgn > 0 ? 101 : 202 })));
        const crag = markNamedPart(makeMesh(`arch_basalt_crag_${sgn > 0 ? 'l' : 'r'}`, cragGeo, matBasalt));
        crag.position.set(sgn * (L.halfSpan * 0.88), L.deckY - 0.04 * S, 0);
        animGroup.add(crag);
        cragGeo.dispose();
    }

    // 3. Colossal Titan Ribcage Vault (Primary Hero Silhouette)
    const ribAnchors = [];
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.42 * S, 0.04 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.036 * S, 6, 5);
    const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.82 * S, 0.42 * S, 0.05 * S, 2, 2.45, 0.55));
    const spineHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.46 * S, 0.52 * S, 0.08 * S, 2, 2.4));

    const zStart = -L.tunnelD * 0.40;
    const zEnd = L.tunnelD * 0.40;
    const spinePts = [];
    const spineRadii = [];

    for (let i = 0; i < L.ribPairs; i++) {
        const u = L.ribPairs === 1 ? 0.5 : i / (L.ribPairs - 1);
        const zPos = zStart + u * (zEnd - zStart);
        const archCrownScale = 1.0 - Math.abs(u - 0.5) * 0.12;
        const localH = L.archH * archCrownScale;
        const localHalfW = L.halfSpan * (0.94 + Math.sin(u * Math.PI) * 0.08);

        spinePts.push([0, localH - 0.04 * S, zPos]);
        spineRadii.push(0.24 * S * (1.05 - Math.abs(u - 0.5) * 0.22));

        // Vertebral hub + dorsal spinous process plate along the top ridge
        const vHub = makeMesh(`titan_vertebra_hub_${i + 1}`, spineHubGeo, matBoneDark);
        vHub.position.set(0, localH - 0.02 * S, zPos);
        animGroup.add(vHub);

        const vPlate = markNamedPart(makeMesh(`titan_spine_fin_${i + 1}`, spinePlateGeo, matBone));
        vPlate.position.set(0, localH + 0.36 * S, zPos - 0.05 * S);
        vPlate.rotation.x = -0.22 - (u - 0.5) * 0.10;
        animGroup.add(vPlate);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sweepZ = (u - 0.5) * 0.26 * S;
            const ribPts = [
                [sgn * (localHalfW * 0.86), L.deckY - 0.14 * S, zPos],
                [sgn * (localHalfW * 1.04), L.deckY + localH * 0.24, zPos + sweepZ * 0.35],
                [sgn * (localHalfW * 0.96), L.deckY + localH * 0.56, zPos + sweepZ * 0.72],
                [sgn * (localHalfW * 0.56), localH * 0.91, zPos + sweepZ * 0.45],
                [sgn * (0.14 * S), localH - 0.02 * S, zPos]
            ];
            const ribRadii = [L.rRibBase * 1.12, L.rRibBase, L.rRibMid, L.rRibMid * 0.84, L.rRibTip];
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, ribRadii, lodSeg(16, 12), lodSeg(8, 6), {
                profile: 'd_trim', aspect: 1.32, normalHint: [0, 0, 1], capEnds: true
            }));
            const ribMesh = markNamedPart(makeMesh(`titan_rib_${i + 1}_${sideTag}`, ribGeo, matBone));
            animGroup.add(ribMesh);
            ribGeo.dispose();

            // Forged iron shackle collar clamping each rib's lower-mid curve
            const shacklePos = [sgn * (localHalfW * 1.02), L.deckY + localH * 0.30, zPos + sweepZ * 0.42];
            const collar = makeMesh(`rib_shackle_collar_${i + 1}_${sideTag}`, collarGeo, matIron);
            collar.position.set(shacklePos[0], shacklePos[1], shacklePos[2]);
            collar.rotation.z = sgn * 0.14;
            animGroup.add(collar);

            const rvt = makeMesh(`rib_shackle_rivet_${i + 1}_${sideTag}`, rivetGeo, matBrass);
            rvt.position.set(shacklePos[0] + sgn * 0.22 * S, shacklePos[1], shacklePos[2] + 0.16 * S);
            animGroup.add(rvt);

            if (i === 0 || i === L.ribPairs - 1) {
                ribAnchors.push({ idx: i, sgn, sideTag, isFront: i === L.ribPairs - 1, pos: shacklePos, zPos, localH, localHalfW });
            }
        }
    }
    collarGeo.dispose();
    rivetGeo.dispose();
    spinePlateGeo.dispose();
    spineHubGeo.dispose();

    // Continuous dorsal spine beam linking all vertebrae
    const spineBeamGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        [[0, L.archH * 0.90, zStart - 0.38 * S], ...spinePts, [0, L.archH * 0.90, zEnd + 0.38 * S]],
        [0.14 * S, ...spineRadii, 0.16 * S],
        lodSeg(14, 10), lodSeg(8, 6), { profile: 'round', capEnds: true }
    ));
    animGroup.add(markNamedPart(makeMesh('titan_spine_ridge', spineBeamGeo, matBoneDark)));
    spineBeamGeo.dispose();

    // Front Hero Keystone Sternum Shield Crest (+Z crown)
    const crestPts = [
        [0, -0.58 * S], [0.46 * S, -0.18 * S], [0.54 * S, 0.34 * S],
        [0.24 * S, 0.56 * S], [0, 0.44 * S], [-0.24 * S, 0.56 * S],
        [-0.54 * S, 0.34 * S], [-0.46 * S, -0.18 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.26 * S, 0.04 * S, { cornerRadius: 0.05 * S }));
    const frontCrest = markNamedPart(makeMesh('titan_front_sternum_crest', crestGeo, matBone));
    frontCrest.position.set(0, L.archH * 0.94 - 0.06 * S, zEnd + 0.28 * S);
    animGroup.add(frontCrest);
    crestGeo.dispose();

    const crestGem = makeMesh('titan_crest_ember_sigil', makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0)), matEmber, false);
    crestGem.position.set(0, L.archH * 0.94 - 0.02 * S, zEnd + 0.42 * S);
    crestGem.scale.set(0.85, 1.35, 0.55);
    animGroup.add(crestGem);

    // 4. Hero Asymmetry: Left Front War-Banner & Right Rear Shattered Rib + Obsidian Shard
    const bannerX = L.halfSpan * 0.72;
    const bannerZ = zEnd + 0.52 * S;
    const poleTopY = L.deckY + 2.95 * S;
    makeStrutBetween('hero_banner_pole', [bannerX, L.deckY - 0.06 * S, bannerZ], [bannerX + 0.16 * S, poleTopY, bannerZ + 0.08 * S], 0.045 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('hero_banner_crossbar', [bannerX - 0.22 * S, poleTopY - 0.22 * S, bannerZ + 0.06 * S], [bannerX + 0.54 * S, poleTopY - 0.22 * S, bannerZ + 0.10 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const finialGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.08 * S], [0.05 * S, 0.24 * S], [0, 0.42 * S]], 8);
    const finial = makeMesh('hero_banner_finial', finialGeo, matBrass);
    finial.position.set(bannerX + 0.16 * S, poleTopY - 0.02 * S, bannerZ + 0.08 * S);
    animGroup.add(finial);
    finialGeo.dispose();

    const clothGeo = makeSubdividedSheet(0.68 * S, 1.55 * S, 0.024 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
        curveZ: 0.16 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
    });
    const bannerCloth = markNamedPart(makeMesh('hero_war_banner', clothGeo, matCloth));
    bannerCloth.position.set(bannerX + 0.16 * S, poleTopY - 0.24 * S, bannerZ + 0.10 * S);
    bannerCloth.receiveShadow = false;
    animGroup.add(bannerCloth);
    clothGeo.dispose();

    // Right rear shattered rib stub + volcanic crystal shard
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.28 * S, 1.35 * S, 5)));
    const obsidianShard = markNamedPart(makeMesh('rear_obsidian_shard_r', shardGeo, matBasaltDark));
    obsidianShard.position.set(-L.halfSpan * 0.96, L.deckY + 0.54 * S, zStart - 0.42 * S);
    obsidianShard.rotation.set(-0.22, 0.35, 0.28);
    animGroup.add(obsidianShard);
    shardGeo.dispose();

    const stubGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        [[-L.halfSpan * 0.78, L.deckY - 0.08 * S, zStart - 0.46 * S], [-L.halfSpan * 0.88, L.deckY + 0.62 * S, zStart - 0.56 * S], [-L.halfSpan * 0.74, L.deckY + 1.18 * S, zStart - 0.52 * S]],
        [0.19 * S, 0.16 * S, 0.10 * S], 10, 7, { profile: 'd_trim', aspect: 1.25, capEnds: true }
    ));
    animGroup.add(makeMesh('rear_broken_rib_stub_r', stubGeo, matBoneDark));
    stubGeo.dispose();

    // 5. Optional Forged Anchor Chains, Corner Bollards, Flanking Lava Braziers & Hanging Censer
    if (hasBrazierAndChains) {
        const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.24 * S, 0.14 * S], [0.16 * S, 0.24 * S],
            [0.15 * S, 0.62 * S], [0.24 * S, 0.72 * S], [0.20 * S, 0.86 * S], [0, 0.92 * S]
        ], 8));
        const linkGeo = new THREE.TorusGeometry(0.085 * S, 0.028 * S, 5, 8);

        for (const anc of ribAnchors) {
            const bxRatio = anc.sgn * 0.86;
            const bzRatio = anc.isFront ? 0.84 : -0.84;
            const bollard = makeMesh(`chain_bollard_${anc.isFront ? 'f' : 'b'}_${anc.sideTag}`, bollardGeo, matIron);
            placeOnPlinth(bollard, plinthTier2, { xRatio: bxRatio, zRatio: bzRatio, margin: 0.22 * S, embed: 0.04 * S });
            animGroup.add(bollard);

            const bTop = [bollard.position.x, bollard.position.y + 0.68 * S, bollard.position.z];
            const midPt = [
                (bTop[0] + anc.pos[0]) * 0.5,
                (bTop[1] + anc.pos[1]) * 0.5 - 0.24 * S,
                (bTop[2] + anc.pos[2]) * 0.5
            ];
            const chainGeo = makeTaperedTube([bTop, midPt, anc.pos], L.rChain, lodSeg(12, 8), 6, { profile: 'round', capEnds: true });
            const chainMesh = markNamedPart(makeMesh(`anchor_chain_${anc.isFront ? 'f' : 'b'}_${anc.sideTag}`, chainGeo, matIron));
            animGroup.add(chainMesh);
            chainGeo.dispose();

            // Sculpted interlocking forged chain links along the catenary
            for (const t of [0.25, 0.5, 0.75]) {
                const it = 1 - t;
                const lx = it * it * bTop[0] + 2 * it * t * midPt[0] + t * t * anc.pos[0];
                const ly = it * it * bTop[1] + 2 * it * t * midPt[1] + t * t * anc.pos[1];
                const lz = it * it * bTop[2] + 2 * it * t * midPt[2] + t * t * anc.pos[2];
                const link = makeMesh(`chain_link_${anc.isFront ? 'f' : 'b'}_${anc.sideTag}_${Math.round(t * 4)}`, linkGeo, matIron);
                link.position.set(lx, ly, lz);
                link.rotation.set(t * Math.PI, anc.sgn * 0.6, 0.4);
                animGroup.add(link);
            }
        }
        bollardGeo.dispose();

        // Cross-vault tension chains linking front and rear rib arches
        for (const sgn of [-1, 1]) {
            const pRear = [sgn * (L.halfSpan * 0.88), L.deckY + L.archH * 0.44, zStart];
            const pFront = [sgn * (L.halfSpan * 0.88), L.deckY + L.archH * 0.44, zEnd];
            const pDip = [sgn * (L.halfSpan * 0.94), L.deckY + L.archH * 0.34, 0];
            const spanChainGeo = makeTaperedTube([pRear, pDip, pFront], L.rChain * 0.92, lodSeg(12, 8), 6, { profile: 'round', capEnds: true });
            animGroup.add(makeMesh(`vault_span_chain_${sgn > 0 ? 'l' : 'r'}`, spanChainGeo, matIron));
            spanChainGeo.dispose();
        }
        linkGeo.dispose();

        // Twin Front Lava Braziers seated cleanly on the plinth corners
        const brazierBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.36 * S, 0], [0.30 * S, 0.18 * S], [0.20 * S, 0.68 * S],
            [0.44 * S, 0.84 * S], [0.48 * S, 1.04 * S], [0.38 * S, 1.08 * S], [0.34 * S, 0.94 * S], [0, 0.92 * S]
        ], 8));
        const coalGeo = makeFaceted(makeImplicitBlob([
            { pos: [0, 0.06 * S, 0], r: [0.28 * S, 0.18 * S, 0.28 * S], k: 0.14 },
            { pos: [0.08 * S, 0.16 * S, 0.04 * S], r: 0.14 * S, k: 0.12 },
            { pos: [-0.09 * S, 0.14 * S, -0.05 * S], r: 0.13 * S, k: 0.12 }
        ], { resolution: 12, noiseAmp: 0.03, seed: 303 }));

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const brazier = markNamedPart(makeMesh(`lava_brazier_${sideTag}`, brazierBaseGeo, matIron));
            placeOnPlinth(brazier, plinthBase, { xRatio: sgn * 0.86, zRatio: 0.86, margin: 0.24 * S, embed: 0.03 * S });
            animGroup.add(brazier);

            const coal = makeMesh(`lava_brazier_embers_${sideTag}`, coalGeo, matEmber, false);
            coal.position.set(brazier.position.x, brazier.position.y + 0.96 * S, brazier.position.z);
            animGroup.add(coal);
        }
        brazierBaseGeo.dispose();
        coalGeo.dispose();

        // Hanging Iron Ember Censer suspended from the front vault apex
        const censerTopY = L.archH * 0.93;
        const censerY = censerTopY - 1.05 * S;
        const censerZ = zEnd * 0.55;
        makeStrutBetween('censer_drop_chain', [0, censerTopY + 0.06 * S, censerZ], [0, censerY + 0.34 * S, censerZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        const censerCapGeo = makeLatheProfile([[0, 0], [0.30 * S, 0.04 * S], [0.22 * S, 0.16 * S], [0, 0.28 * S]], 8);
        const censerCap = markNamedPart(makeMesh('hanging_censer_cap', censerCapGeo, matIron));
        censerCap.position.set(0, censerY + 0.18 * S, censerZ);
        animGroup.add(censerCap);

        const censerBot = makeMesh('hanging_censer_base', censerCapGeo, matBrass);
        censerBot.position.set(0, censerY - 0.22 * S, censerZ);
        censerBot.rotation.x = Math.PI;
        animGroup.add(censerBot);
        censerCapGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang) * 0.24 * S;
            const cz = censerZ + Math.sin(ang) * 0.24 * S;
            makeStrutBetween(`censer_bar_${ci + 1}`, [cx, censerY + 0.20 * S, cz], [cx, censerY - 0.22 * S, cz], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const censerCore = markNamedPart(makeMesh('hanging_censer_core', makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0)), matEmber, false));
        censerCore.position.set(0, censerY - 0.02 * S, censerZ);
        animGroup.add(censerCore);
    }

    // 6. Standard Hardware Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['character_rider', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.archH + 0.62 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.deckY + 0.08 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    // 7. Walkable Multi-Box Analytical Physics Colliders (Zero Invisible Wall in Portal)
    addCollider({
        name: 'col_arch_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.deckY * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_arch_pillar_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sgn * (L.halfSpan * 0.90), L.deckY + (L.archH - L.deckY) * 0.45, 0],
            halfExtents: [0.68 * S, (L.archH - L.deckY) * 0.45, L.tunnelD * 0.52],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_arch_crown', type: 'box', parentNode: animGroup,
        center: [0, L.archH + 0.08 * S, 0],
        halfExtents: [L.halfSpan * 0.72, 0.52 * S, L.tunnelD * 0.50],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}