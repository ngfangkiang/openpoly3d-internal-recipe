// Asset: alien_stone_arch | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted porous xenolithic stone arch with stepped alien plinth, carved rune steles,
// optional bioluminescent crystal clusters, obelisk waystone, and articulated keystone energy core.

export const meta = {
    id: 'alien_stone_arch',
    name: 'Alien Stone Arch',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_archway', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'arch', 'stone', 'monolith', 'ruins', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'basalt_magenta', 'terracotta_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        archHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.4, step: 0.4 },
        hasCrystalAndRelics: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cyan Arch',
            values: { colorway: 'obsidian_cyan', accentColor: '', archSpan: 4.4, archHeight: 4.6, hasCrystalAndRelics: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Weathered Span',
            values: { colorway: 'obsidian_cyan', accentColor: '', archSpan: 3.6, archHeight: 3.8, hasCrystalAndRelics: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Xeno Portal',
            values: { colorway: 'basalt_magenta', accentColor: '', archSpan: 5.2, archHeight: 5.4, hasCrystalAndRelics: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'basalt_magenta', accentColor: '#00E5FF', archSpan: 4.4, archHeight: 5.0, hasCrystalAndRelics: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Terracotta Ruin',
            values: { colorway: 'terracotta_amber', accentColor: '#FF9E2C', archSpan: 4.8, archHeight: 4.2, hasCrystalAndRelics: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_tree', 'alien_obelisk_beacon', 'exoplanet_rover_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeImplicitBlob, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'basalt_magenta', 'terracotta_amber'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.6, 5.2, 4.4);
    const archHeight = clamp(options.archHeight, 3.8, 5.4, 4.6);
    const hasCrystalAndRelics = options.hasCrystalAndRelics !== undefined ? Boolean(options.hasCrystalAndRelics) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasCrystalAndRelics, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            soil: '#464258', stone: '#646A7D', trim: '#3D4254', flora: '#3B9E8C',
            alloy: '#9FB0C4', glow: '#00E5FF', decalBg: '#272C3D'
        },
        basalt_magenta: {
            soil: '#42394F', stone: '#5A586E', trim: '#363247', flora: '#8A4F9E',
            alloy: '#B4A6C2', glow: '#FF3B6B', decalBg: '#2A2238'
        },
        terracotta_amber: {
            soil: '#735446', stone: '#9B725D', trim: '#5B4036', flora: '#4C8F66',
            alloy: '#C9A46A', glow: '#FF9E2C', decalBg: '#3D2B24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanM = archSpan * S;
    const heightM = archHeight * S;
    const plinthH = 0.28 * S;
    const daisH = 0.14 * S;
    const plinthTopY = plinthH + daisH - 0.02 * S;

    const L = strictLayout({
        S,
        spanM,
        halfSpan: spanM * 0.5,
        heightM,
        plinthW: spanM + 2.35 * S,
        plinthH,
        plinthD: 3.85 * S,
        daisW: spanM + 1.55 * S,
        daisH,
        daisD: 2.85 * S,
        plinthTopY,
        pierX: spanM * 0.39,
        rPier: 0.58 * S,
        archClearH: heightM - 0.92 * S,
        archTopY: plinthTopY + heightM,
        apexX: 0.14 * S,
        rCore: 0.24 * S,
        hasCrystalAndRelics
    });

    const matSoil = makeMat('mat_arch_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_arch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'stone'
    });
    const matFlora = makeMat('mat_arch_flora', 'organic_skin', {
        color: pal.flora, roughness: 0.44, metalness: 0.04, microKind: 'scales'
    });
    const matAlloy = makeMat('mat_arch_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_arch_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 0.45, pulseAmpRange: [0.75, 1.15] });

    const glyphDecalMat = makeCanvasDecal('mat_arch_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.decalBg, primaryColor: pal.alloy, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.22, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_soil) matByName.mat_arch_soil.color.set(p.soil);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_flora) matByName.mat_arch_flora.color.set(p.flora);
        if (matByName.mat_arch_alloy) matByName.mat_arch_alloy.color.set(p.alloy);
        if (matByName.mat_arch_crystal) {
            matByName.mat_arch_crystal.color.set(g);
            setDayEmissive(matByName.mat_arch_crystal, g, 0.28);
            setNightEmissive(matByName.mat_arch_crystal, g, 1.55);
        }
        if (matByName.mat_arch_glyph_decal) {
            setDayEmissive(matByName.mat_arch_glyph_decal, g, 0.16);
            setNightEmissive(matByName.mat_arch_glyph_decal, g, 0.95);
        }
    });

    // ---- 1. Stepped Xenolith Diorama Plinth & Stepping Stone Path ----
    const plinth = markNamedPart(makeMesh(
        'arch_terrain_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35, 0.95),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dais = markNamedPart(makeMesh(
        'arch_upper_dais',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.08 * S, 2, 2.45, 0.96)),
        matTrim
    ));
    dais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.02 * S, 0);
    animGroup.add(dais);

    const stepSpecs = [
        [0, 1.05 * S, 1.18 * S, 0.62 * S, 0.07 * S, 0.02],
        [-0.08 * S, 0.04 * S, 1.32 * S, 0.74 * S, 0.082 * S, -0.04],
        [0.06 * S, -1.02 * S, 1.14 * S, 0.58 * S, 0.074 * S, 0.05]
    ];
    for (const [idx, spec] of stepSpecs.entries()) {
        const [sx, sz, sw, sd, sh, ry] = spec;
        const stepMesh = makeMesh(
            `arch_stepping_stone_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, sd, 0.03 * S, 2, 2.4)),
            matStone
        );
        stepMesh.position.set(sx, L.plinthTopY + sh * 0.5 - 0.015 * S, sz);
        stepMesh.rotation.y = ry;
        animGroup.add(stepMesh);
    }

    // ---- 2. Primary Sculpted Porous Xenolithic Stone Arch (makeImplicitBlob) ----
    const pY0 = L.plinthTopY - 0.06 * S;
    const pY1 = L.plinthTopY + L.heightM * 0.34;
    const pY2 = L.plinthTopY + L.heightM * 0.68;
    const pY3 = L.plinthTopY + L.heightM * 0.90;
    const apexY = L.plinthTopY + L.heightM * 0.96;

    const archPrimitives = [
        // Left pier (slightly broader asymmetric hero shoulder)
        { op: 'add', a: [-L.pierX - 0.14 * S, pY0, 0.04 * S], b: [-L.pierX - 0.04 * S, pY1, 0.02 * S], r: [L.rPier * 1.18, L.rPier * 1.02] },
        { op: 'add', a: [-L.pierX - 0.04 * S, pY1, 0.02 * S], b: [-L.pierX * 0.72, pY2, -0.02 * S], r: [L.rPier * 1.02, L.rPier * 0.88] },
        { op: 'add', a: [-L.pierX * 0.72, pY2, -0.02 * S], b: [L.apexX - 0.42 * S, pY3, 0], r: [L.rPier * 0.88, L.rPier * 0.76] },
        // Left shoulder overhang shelf
        { op: 'add', a: [-L.pierX - 0.42 * S, pY1 + 0.32 * S, 0.06 * S], b: [-L.pierX + 0.06 * S, pY1 + 0.42 * S, -0.04 * S], r: [0.32 * S, 0.42 * S] },
        // Right pier (swept slightly taller into asymmetric crown)
        { op: 'add', a: [L.pierX + 0.10 * S, pY0, -0.04 * S], b: [L.pierX + 0.02 * S, pY1, -0.02 * S], r: [L.rPier * 1.12, L.rPier * 0.96] },
        { op: 'add', a: [L.pierX + 0.02 * S, pY1, -0.02 * S], b: [L.pierX * 0.70, pY2 + 0.14 * S, 0.02 * S], r: [L.rPier * 0.96, L.rPier * 0.84] },
        { op: 'add', a: [L.pierX * 0.70, pY2 + 0.14 * S, 0.02 * S], b: [L.apexX + 0.36 * S, pY3 + 0.08 * S, 0], r: [L.rPier * 0.84, L.rPier * 0.74] },
        // Crown bridge span
        { op: 'add', a: [L.apexX - 0.46 * S, pY3, 0], b: [L.apexX + 0.42 * S, apexY, 0], r: [L.rPier * 0.78, L.rPier * 0.74] },
        // Wind-carved alien erosion hollows (negative spheres)
        { op: 'sub', pos: [-L.pierX * 0.94, pY2 + 0.18 * S, 0.44 * S], r: 0.30 * S },
        { op: 'sub', pos: [L.pierX * 0.92, pY1 + 0.38 * S, -0.44 * S], r: 0.28 * S },
        { op: 'sub', pos: [L.apexX - 0.12 * S, apexY - 0.28 * S, 0.46 * S], r: 0.22 * S }
    ];

    const archBlobGeo = makeImplicitBlob(archPrimitives, {
        resolution: 26, blend: 0.28 * S, noiseAmp: 0.032 * S, noiseFreq: 2.1, creaseAO: 0.36, seed: 19
    });
    const archHero = markNamedPart(makeMesh('alien_arch_span', archBlobGeo, matStone));
    animGroup.add(archHero);

    // ---- 3. Carved Xenolith Collar Ribbing, Capstone Diadem & Buttress Boulders ----
    const ribPts = [
        [-0.38 * S, 0], [0.38 * S, 0], [0.46 * S, 0.14 * S],
        [0.34 * S, 0.30 * S], [-0.34 * S, 0.30 * S], [-0.46 * S, 0.14 * S]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 1.24 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.04 * S }));
    for (const [side, sx, tiltZ, yOff] of [
        ['l_low', -L.pierX - 0.08 * S, -0.08, pY0 + 0.48 * S],
        ['l_mid', -L.pierX * 0.92, -0.18, pY1 + 0.56 * S],
        ['r_low', L.pierX + 0.05 * S, 0.07, pY0 + 0.52 * S],
        ['r_mid', L.pierX * 0.90, 0.20, pY1 + 0.64 * S]
    ]) {
        const rib = makeMesh(`arch_carved_collar_${side}`, ribGeo, matTrim);
        rib.position.set(sx, yOff, 0);
        rib.rotation.z = tiltZ;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const crownLower = markNamedPart(makeMesh(
        'arch_crown_diadem',
        bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.26 * S, 1.18 * S, 0.05 * S, 2, 2.45, 0.88)),
        matTrim
    ));
    crownLower.position.set(L.apexX, L.archTopY - 0.08 * S, 0);
    crownLower.rotation.z = 0.05;
    animGroup.add(crownLower);

    const crownCrest = makeMesh(
        'arch_crown_finial',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.22 * S, 0.78 * S, 0.04 * S, 2, 2.45, 0.82)),
        matStone
    );
    crownCrest.position.set(L.apexX + 0.06 * S, L.archTopY + 0.10 * S, 0);
    crownCrest.rotation.z = 0.05;
    animGroup.add(crownCrest);

    // Flank buttress boulders grounded cleanly inside plinth footprint (bottom >= 0.05*S)
    const boulderSpecs = [
        ['l_front', -L.pierX - 0.62 * S, 0.52 * S, 0.42 * S, 1.18, 0.82, 1.05, 11],
        ['l_back', -L.pierX - 0.54 * S, -0.62 * S, 0.36 * S, 1.08, 0.78, 1.12, 23],
        ['r_front', L.pierX + 0.58 * S, 0.48 * S, 0.38 * S, 1.14, 0.84, 1.02, 37],
        ['r_back', L.pierX + 0.56 * S, -0.56 * S, 0.44 * S, 1.22, 0.86, 1.08, 49]
    ];
    for (const [tag, bx, bz, rB, scX, scY, scZ, bSeed] of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB, {
            wSeg: 9, hSeg: 7, amp: 0.14, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: bSeed
        })));
        const bMesh = makeMesh(`arch_buttress_rock_${tag}`, bGeo, matStone);
        bMesh.position.set(bx, L.plinthTopY + rB * scY * 0.45, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // ---- 4. Front & Back Recessed Alien Rune Steles + 512px Glyph Decals ----
    const steleGeo = makeRecessedPanel(0.56 * S, 0.76 * S, 0.18 * S, 0.07 * S, 0.08 * S, 0.02 * S);
    const frontStele = markNamedPart(makeMesh('arch_rune_stele_front', steleGeo, matTrim));
    frontStele.position.set(-L.pierX - 0.02 * S, L.plinthTopY + 1.24 * S, L.rPier * 0.92 + 0.06 * S);
    frontStele.rotation.y = -0.14;
    animGroup.add(frontStele);

    mountSurfaceDecal('arch_glyph_panel_front', frontStele, glyphDecalMat, [0.38 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const backStele = markNamedPart(makeMesh('arch_rune_stele_back', steleGeo, matTrim));
    backStele.position.set(L.pierX + 0.02 * S, L.plinthTopY + 1.32 * S, -(L.rPier * 0.90 + 0.06 * S));
    backStele.rotation.y = Math.PI - 0.12;
    animGroup.add(backStele);

    mountSurfaceDecal('arch_glyph_panel_back', backStele, glyphDecalMat, [0.38 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });
    steleGeo.dispose();

    // ---- 5. Alien Bioluminescent Spore Pods & Pier Tendrils (Always Present) ----
    const podCapGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.22, seed: 61 });
    const podGlowGeo = makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 71 });
    const podLocations = [
        [-L.pierX - 0.86 * S, 0.92 * S, 0.34 * S, 0.12, -0.14],
        [-L.pierX - 0.68 * S, 1.12 * S, 0.22 * S, 0.18, 0.10],
        [L.pierX + 0.78 * S, -0.96 * S, 0.32 * S, -0.14, 0.12],
        [L.pierX + 0.56 * S, -1.10 * S, 0.20 * S, -0.10, -0.12]
    ];
    for (const [idx, pSpec] of podLocations.entries()) {
        const [px, pz, stemH, leanX, leanZ] = pSpec;
        const stemGeo = makeTaperedTube(
            [[px, L.plinthTopY - 0.04 * S, pz], [px + leanX * 0.4 * S, L.plinthTopY + stemH * 0.55, pz + leanZ * 0.4 * S], [px + leanX * S, L.plinthTopY + stemH, pz + leanZ * S]],
            [0.065 * S, 0.048 * S, 0.036 * S], 8, 8
        );
        const stem = makeMesh(`alien_spore_stem_${idx + 1}`, stemGeo, matTrim);
        const cap = makeMesh(`alien_spore_cap_${idx + 1}`, podCapGeo, matFlora);
        cap.position.set(px + leanX * S, L.plinthTopY + stemH + 0.04 * S, pz + leanZ * S);
        cap.scale.setScalar(idx % 2 === 0 ? 1.0 : 0.74);
        const bulb = makeMesh(`alien_spore_bulb_${idx + 1}`, podGlowGeo, matCrystal, false);
        bulb.position.set(px + leanX * S, L.plinthTopY + stemH + 0.15 * S * (idx % 2 === 0 ? 1.0 : 0.74), pz + leanZ * S);
        animGroup.add(stem, cap, bulb);
    }
    podCapGeo.dispose();
    podGlowGeo.dispose();

    // Organic alien tendrils wrapping outer pier flanks
    for (const [side, sx, dirX] of [['l', -L.pierX - 0.38 * S, -1], ['r', L.pierX + 0.36 * S, 1]]) {
        const vineGeo = makeTaperedTube([
            [sx - dirX * 0.06 * S, L.plinthTopY + 0.18 * S, 0.32 * S],
            [sx + dirX * 0.14 * S, L.plinthTopY + L.heightM * 0.30, 0.18 * S],
            [sx + dirX * 0.02 * S, L.plinthTopY + L.heightM * 0.54, -0.18 * S],
            [sx - dirX * 0.24 * S, L.plinthTopY + L.heightM * 0.72, -0.06 * S]
        ], [0.08 * S, 0.065 * S, 0.048 * S, 0.028 * S], 14, 8);
        const vine = makeMesh(`alien_pier_tendril_${side}`, vineGeo, matFlora);
        animGroup.add(vine);
    }

    // ---- 6. Structure Knob: Bioluminescent Crystals, Obelisk Waystone & Keystone Energy Core ----
    if (L.hasCrystalAndRelics) {
        // 6A. Asymmetric Hero Alien Obelisk Waystone on Left-Front Terrace
        const obX = -L.pierX + 0.52 * S;
        const obZ = 1.06 * S;
        const obBase = makeMesh(
            'alien_obelisk_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.16 * S, 0.54 * S, 0.03 * S, 2, 2.45)),
            matTrim
        );
        obBase.position.set(obX, L.plinthTopY + 0.06 * S, obZ);
        const obShaft = markNamedPart(makeMesh(
            'alien_obelisk_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 1.38 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.68)),
            matStone
        ));
        obShaft.position.set(obX, L.plinthTopY + 0.80 * S, obZ);
        obShaft.rotation.y = 0.26;
        const obCollar = makeMesh(
            'alien_obelisk_collar',
            makeRoundedBox(0.34 * S, 0.10 * S, 0.34 * S, 0.02 * S, 2, 2.5),
            matAlloy
        );
        obCollar.position.set(obX, L.plinthTopY + 1.12 * S, obZ);
        obCollar.rotation.y = 0.26;
        const obBeacon = makeMesh(
            'alien_obelisk_beacon',
            makeFaceted(makeLatheProfile([[0, 0], [0.11 * S, 0.14 * S], [0, 0.34 * S]], 6)),
            matCrystal, false
        );
        obBeacon.position.set(obX, L.plinthTopY + 1.44 * S, obZ);
        animGroup.add(obBase, obShaft, obCollar, obBeacon);

        // 6B. Articulated Keystone Energy Core (core_pivot) + Physically Bridged Alloy Cradle
        const coreY = L.plinthTopY + L.archClearH - 0.16 * S;
        const coreX = L.apexX;
        const cradleRingGeo = makeTaperedTube(
            [
                [coreX - 0.42 * S, coreY + 0.26 * S, 0],
                [coreX, coreY + 0.38 * S, 0],
                [coreX + 0.42 * S, coreY + 0.26 * S, 0]
            ],
            [0.055 * S, 0.072 * S, 0.055 * S], 12, 8
        );
        const cradleArch = markNamedPart(makeMesh('arch_keystone_cradle', cradleRingGeo, matAlloy));
        animGroup.add(cradleArch);

        makeStrutBetween(
            'keystone_strut_l',
            [coreX - 0.64 * S, coreY + 0.56 * S, 0],
            [coreX - 0.34 * S, coreY + 0.24 * S, 0],
            [0.05 * S, 0.04 * S], matAlloy, { parent: animGroup, embed: 0.04 * S }
        );
        makeStrutBetween(
            'keystone_strut_r',
            [coreX + 0.64 * S, coreY + 0.56 * S, 0],
            [coreX + 0.34 * S, coreY + 0.24 * S, 0],
            [0.05 * S, 0.04 * S], matAlloy, { parent: animGroup, embed: 0.04 * S }
        );
        makeStrutBetween(
            'keystone_spindle_top',
            [coreX, coreY + 0.44 * S, 0],
            [coreX, coreY + L.rCore * 1.15, 0],
            0.036 * S, matAlloy, { parent: animGroup, embed: 0.03 * S }
        );

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [coreX, coreY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.6 }
        });
        const coreGemGeo = makeFaceted(makeLatheProfile([
            [0, -L.rCore * 1.35],
            [L.rCore * 0.78, -L.rCore * 0.22],
            [L.rCore * 0.88, L.rCore * 0.20],
            [0, L.rCore * 1.35]
        ], 6));
        const coreGem = markNamedPart(makeMesh('keystone_energy_crystal', coreGemGeo, matCrystal, false));
        corePivot.add(coreGem);

        const rGimbal = L.rCore * 1.32;
        const gimbalPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            gimbalPts.push([Math.cos(ang) * rGimbal, Math.sin(ang) * rGimbal * 0.34, Math.sin(ang) * rGimbal]);
        }
        const gimbalMesh = makeMesh('keystone_gimbal_ring', makeTaperedTube(gimbalPts, 0.028 * S, 18, 8, { closed: true }), matAlloy);
        corePivot.add(gimbalMesh);

        // 6C. Bioluminescent Crystal Clusters (Non-Overlapping Footprints)
        const crystalSpecs = [
            // Right-front terrace cluster
            [L.pierX + 0.48 * S, L.plinthTopY - 0.03 * S, 0.94 * S, 0.14 * S, 0.82 * S, 0.16, -0.18],
            [L.pierX + 0.70 * S, L.plinthTopY - 0.03 * S, 0.84 * S, 0.11 * S, 0.56 * S, 0.24, 0.22],
            [L.pierX + 0.36 * S, L.plinthTopY - 0.03 * S, 1.08 * S, 0.09 * S, 0.44 * S, -0.14, 0.26],
            // Left-rear terrace cluster
            [-L.pierX - 0.26 * S, L.plinthTopY - 0.03 * S, -0.96 * S, 0.13 * S, 0.74 * S, -0.22, -0.14],
            [-L.pierX - 0.48 * S, L.plinthTopY - 0.03 * S, -0.86 * S, 0.10 * S, 0.50 * S, -0.16, 0.24],
            // Upper left shoulder crystal outcrop
            [-L.pierX - 0.22 * S, pY1 + 0.44 * S, 0.04 * S, 0.11 * S, 0.62 * S, 0.10, 0.32],
            [-L.pierX - 0.38 * S, pY1 + 0.38 * S, 0.12 * S, 0.08 * S, 0.42 * S, 0.18, 0.46]
        ];
        for (const [idx, cSpec] of crystalSpecs.entries()) {
            const [cx, cy, cz, rCrys, hCrys, rx, rz] = cSpec;
            const cGeo = makeFaceted(makeLatheProfile([
                [0, 0],
                [rCrys, 0.02 * S],
                [rCrys * 0.88, hCrys * 0.72],
                [0, hCrys]
            ], 6));
            const cMesh = makeMesh(`alien_crystal_spire_${idx + 1}`, cGeo, matCrystal, false);
            cMesh.position.set(cx, cy, cz);
            cMesh.rotation.set(rx, idx * 0.7, rz);
            animGroup.add(cMesh);
        }

        // 6D. Top-Down Crown Metal Clamps & Beacon Ring (Polished Top-Down & Back-3/4 Detail)
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 1.24 * S, 0.03 * S, 2, 2.5));
        for (const [ci, dx] of [-0.52 * S, 0.52 * S].entries()) {
            const clampMesh = makeMesh(`arch_crown_clamp_${ci + 1}`, clampGeo, matAlloy);
            clampMesh.position.set(L.apexX + dx, L.archTopY - 0.04 * S, 0);
            clampMesh.rotation.z = 0.05;
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const rTopRing = 0.28 * S;
        const topRingPts = [];
        for (let i = 0; i < 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            topRingPts.push([L.apexX + 0.06 * S + Math.cos(ang) * rTopRing, L.archTopY + 0.21 * S, Math.sin(ang) * rTopRing]);
        }
        const topRing = makeMesh('arch_crown_beacon_ring', makeTaperedTube(topRingPts, 0.034 * S, 16, 8, { closed: true }), matAlloy);
        animGroup.add(topRing);
    }

    // ---- 7. Standard Sockets & Walkthrough-Safe Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.44], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [L.apexX + 0.06 * S, L.archTopY + 0.22 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('custom_portal_core', animGroup, [0, L.plinthTopY + L.archClearH * 0.48, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'pickup']
    });

    addAutoCollider(plinth, { name: 'col_arch_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_arch_pier_l', type: 'box', parentNode: animGroup,
        center: [-L.pierX, L.plinthTopY + L.heightM * 0.46, 0],
        halfExtents: [L.rPier * 1.15, L.heightM * 0.46, L.rPier * 1.10],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pier_r', type: 'box', parentNode: animGroup,
        center: [L.pierX, L.plinthTopY + L.heightM * 0.46, 0],
        halfExtents: [L.rPier * 1.10, L.heightM * 0.46, L.rPier * 1.10],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_lintel', type: 'box', parentNode: animGroup,
        center: [L.apexX, L.archTopY - 0.36 * S, 0],
        halfExtents: [L.pierX + 0.35 * S, 0.48 * S, L.rPier * 1.05],
        layer: 'architecture'
    });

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