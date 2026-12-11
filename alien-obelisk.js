// Asset: alien_obelisk | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered alien basalt monolith on an octagonal stepped dais with recessed glyph altar,
// helical alloy ribs, asymmetric relay pylon & porous rock arch, optional levitating halo & crystal clusters.

export const meta = {
    id: 'alien_obelisk',
    name: 'Alien Exoplanet Obelisk',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monolith', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['alien', 'obelisk', 'monolith', 'exoplanet', 'sci-fi', 'ruin', 'crystal', 'structure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'violet_xenolith', 'emerald_biolith'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        obeliskHeight: { type: 'number', group: 'proportion', default: 7.6, min: 6.2, max: 9.4, step: 0.4 },
        hasFloatingHalo: { type: 'boolean', group: 'structure', default: true },
        crystalClusterCount: { type: 'integer', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyan Monolith', values: { colorway: 'obsidian_cyan', accentColor: '', obeliskHeight: 7.6, hasFloatingHalo: true, crystalClusterCount: 4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Biolith Spire', values: { colorway: 'emerald_biolith', accentColor: '', obeliskHeight: 6.2, hasFloatingHalo: false, crystalClusterCount: 2, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Xenolith Altar', values: { colorway: 'violet_xenolith', accentColor: '', obeliskHeight: 9.4, hasFloatingHalo: true, crystalClusterCount: 6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturnal Beacon', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', obeliskHeight: 8.0, hasFloatingHalo: true, crystalClusterCount: 6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dormant Bare Obelisk', values: { colorway: 'violet_xenolith', accentColor: '#FF3B6B', obeliskHeight: 8.6, hasFloatingHalo: false, crystalClusterCount: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alien_spore_tree', 'alien_crystal_cluster', 'alien_portal_arch', 'alien_relay_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'violet_xenolith', 'emerald_biolith'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const obeliskHeight = clamp(options.obeliskHeight, 6.2, 9.4, 7.6);
    const hasFloatingHalo = options.hasFloatingHalo !== undefined ? Boolean(options.hasFloatingHalo) : true;
    const crystalClusterCount = clampInt(options.crystalClusterCount, 0, 6, 4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, obeliskHeight, hasFloatingHalo, crystalClusterCount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: { stone: '#363E4D', plinth: '#4A5262', trim: '#7D8EA6', alloy: '#B8C4D0', crystal: '#00B8D4', glow: '#00E5FF', soil: '#3D374A' },
        violet_xenolith: { stone: '#3D344E', plinth: '#524766', trim: '#9B8AB4', alloy: '#D4A24C', crystal: '#D81B60', glow: '#FF3B6B', soil: '#3A2E44' },
        emerald_biolith: { stone: '#2D403D', plinth: '#425854', trim: '#7E9E92', alloy: '#C4B078', crystal: '#00C853', glow: '#39FF88', soil: '#2F3B36' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = obeliskHeight / 7.6;
    const L = strictLayout({
        S,
        rPlinth1: 2.35 * S, plinthH1: 0.44 * S,
        rPlinth2: 1.78 * S, plinthH2: 0.42 * S,
        rCollar: 1.32 * S, collarH: 0.24 * S,
        shaftW: 1.56 * S, lowerH: 3.15 * S * hScale,
        midBandH: 0.34 * S,
        upperW: 1.22 * S, upperH: 2.25 * S * hScale,
        coreChamberH: 0.72 * S,
        capH: 1.25 * S * hScale,
        plinthTopY: (0.44 + 0.42) * S,
        shaftBaseY: (0.44 + 0.42 + 0.24 - 0.04) * S,
        hasFloatingHalo,
        crystalClusterCount
    });

    const matSoil = makeMat('mat_obelisk_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_obelisk_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_obelisk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines'
    });
    const matAlloy = makeMat('mat_obelisk_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_obelisk_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGlow = makeMat('mat_obelisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_soil) matByName.mat_obelisk_soil.color.set(p.soil);
        if (matByName.mat_obelisk_plinth) matByName.mat_obelisk_plinth.color.set(p.plinth);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_trim) matByName.mat_obelisk_trim.color.set(p.trim);
        if (matByName.mat_obelisk_alloy) matByName.mat_obelisk_alloy.color.set(p.alloy);
        if (matByName.mat_obelisk_crystal) {
            matByName.mat_obelisk_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_obelisk_crystal, g, 0.12);
            setNightEmissive(matByName.mat_obelisk_crystal, g, 0.45);
        }
        if (matByName.mat_obelisk_glow) {
            matByName.mat_obelisk_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_glow, g, 0.38);
            setNightEmissive(matByName.mat_obelisk_glow, g, 1.65);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    // 1. Stepped Octagonal Dais & Ceremonial Front Steps
    const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth1), L.plinthH1, 0.04 * S, { axis: 'y', cornerRadius: 0.16 * S, bevelSegments: 2 }));
    const plinth1 = markNamedPart(makeMesh('obelisk_plinth_tier1', plinth1Geo, matSoil));
    plinth1.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinth1);
    plinth1Geo.dispose();

    const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth2), L.plinthH2, 0.035 * S, { axis: 'y', cornerRadius: 0.14 * S, bevelSegments: 2 }));
    const plinth2 = markNamedPart(makeMesh('obelisk_plinth_tier2', plinth2Geo, matPlinth));
    plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth2);
    plinth2Geo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rCollar), L.collarH, 0.025 * S, { axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2 }));
    const baseCollar = markNamedPart(makeMesh('obelisk_base_collar', collarGeo, matAlloy));
    baseCollar.position.set(0, L.plinthTopY + L.collarH * 0.5 - 0.03 * S, 0);
    animGroup.add(baseCollar);
    collarGeo.dispose();

    const step1 = makeMesh('obelisk_front_step_1', makeRoundedBox(1.48 * S, 0.24 * S, 0.56 * S, 0.035 * S, 2, 2.45), matPlinth);
    step1.position.set(0, 0.12 * S, L.rPlinth1 * 0.92 + 0.16 * S);
    const step2 = makeMesh('obelisk_front_step_2', makeRoundedBox(1.24 * S, 0.24 * S, 0.44 * S, 0.035 * S, 2, 2.45), matTrim);
    step2.position.set(0, L.plinthH1 + 0.10 * S, L.rPlinth2 * 0.92 + 0.12 * S);
    animGroup.add(step1, step2);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 1.48 * S, 0.52 * S, 0.05 * S, 2, 2.45, 0.68));
    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5 + Math.PI * 0.25;
        const dist = L.shaftW * 0.66;
        const but = makeMesh(`obelisk_corner_buttress_${bi + 1}`, buttressGeo, matTrim);
        but.position.set(Math.sin(ang) * dist, L.plinthTopY + 0.68 * S, Math.cos(ang) * dist);
        but.rotation.y = ang;
        but.rotateX(-0.22);
        animGroup.add(but);
    }
    buttressGeo.dispose();

    // 2. Tapered Two-Tier Alien Monolith Shaft
    const lowerShaft = markNamedPart(makeMesh('obelisk_lower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.lowerH, L.shaftW, 0.09 * S, 2, 2.5, 0.78)), matStone));
    lowerShaft.position.set(0, L.shaftBaseY + L.lowerH * 0.5, 0);
    animGroup.add(lowerShaft);

    const midBandY = L.shaftBaseY + L.lowerH - 0.03 * S;
    const midBand = markNamedPart(makeMesh('obelisk_mid_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.86, L.midBandH, L.shaftW * 0.86, 0.06 * S, 2, 2.5)), matAlloy));
    midBand.position.set(0, midBandY + L.midBandH * 0.5, 0);
    animGroup.add(midBand);

    const upperBaseY = midBandY + L.midBandH - 0.03 * S;
    const upperShaft = markNamedPart(makeMesh('obelisk_upper_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperW, 0.08 * S, 2, 2.5, 0.64)), matStone));
    upperShaft.position.set(0, upperBaseY + L.upperH * 0.5, 0);
    animGroup.add(upperShaft);

    const neckY = upperBaseY + L.upperH - 0.03 * S;
    const topCollar = markNamedPart(makeMesh('obelisk_top_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.72, 0.24 * S, L.upperW * 0.72, 0.05 * S, 2, 2.5)), matAlloy));
    topCollar.position.set(0, neckY + 0.10 * S, 0);
    animGroup.add(topCollar);

    // 3. Recessed Front Alien Glyph Altar (+Z) & 512px Procedural Motif Decal
    const nicheBotY = L.shaftBaseY + 0.42 * S;
    const nicheH = 1.48 * S;
    const nicheD = 0.28 * S;
    const nicheRecess = 0.16 * S;
    const zWallAtNicheBot = L.shaftW * 0.5 * (1 - 0.22 * ((nicheBotY - L.shaftBaseY) / L.lowerH));
    const frontNiche = markNamedPart(makeMesh('obelisk_front_altar_niche', makeRecessedPanel(0.92 * S, nicheH, nicheD, 0.12 * S, nicheRecess, 0.025 * S), matTrim));
    frontNiche.position.set(0, nicheBotY + nicheH * 0.5, zWallAtNicheBot + nicheD * 0.5 - (nicheD - nicheRecess) + 0.025 * S);
    animGroup.add(frontNiche);

    const matGlyphDecal = makeCanvasDecal('mat_obelisk_glyph_tablet', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1E2430', primaryColor: pal.alloy, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.34, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.moveTo(w * 0.26, h * 0.62);
        ctx2d.lineTo(w * 0.74, h * 0.62);
        ctx2d.moveTo(w * 0.34, h * 0.76);
        ctx2d.lineTo(w * 0.66, h * 0.76);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.20, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('obelisk_front_glyph_tablet', frontNiche, matGlyphDecal, [0.62 * S, 1.16 * S], {
        face: '+z', insideRecess: true, recessDepth: nicheRecess, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Back-3/4 Power Spine (-Z) & Side Energy Channels (±X)
    const rearHousing = markNamedPart(makeMesh('obelisk_rear_conduit_housing', makeRecessedPanel(0.76 * S, 1.35 * S, 0.26 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matTrim));
    rearHousing.position.set(0, L.shaftBaseY + 1.05 * S, -(L.shaftW * 0.45 + 0.08 * S));
    animGroup.add(rearHousing);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `obelisk_rear_pipe_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.24 * S, L.plinthTopY + 0.12 * S, -(L.rCollar * 0.82)],
            [sx * 0.22 * S, midBandY + L.midBandH * 0.5, -(L.shaftW * 0.41)],
            0.055 * S, matAlloy, { parent: animGroup, embed: 0.04 * S }
        );
    }

    const sideChannelGeo = makeRoundedBox(0.18 * S, L.lowerH * 0.76, 0.46 * S, 0.03 * S, 1, 2.5, 0.82);
    const slitGeo = makeRoundedBox(0.08 * S, 0.46 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    const clampGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.58 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ch = makeMesh(`obelisk_side_channel_${tag}`, sideChannelGeo, matTrim);
        ch.position.set(sx * (L.shaftW * 0.46), L.shaftBaseY + L.lowerH * 0.48, 0);
        ch.rotation.z = sx * 0.055;
        animGroup.add(ch);

        for (let ci = 0; ci < 2; ci++) {
            const cy = L.shaftBaseY + L.lowerH * (0.28 + ci * 0.42);
            const cx = sx * (L.shaftW * 0.5 * (1 - 0.22 * (0.28 + ci * 0.42)) + 0.04 * S);
            const cl = makeMesh(`obelisk_side_clamp_${tag}_${ci + 1}`, clampGeo, matAlloy);
            cl.position.set(cx, cy, 0);
            animGroup.add(cl);
        }

        for (let si = 0; si < 3; si++) {
            const u = 0.22 + si * 0.28;
            const sy = upperBaseY + L.upperH * u;
            const sxPos = sx * (L.upperW * 0.5 * (1 - 0.36 * u) + 0.02 * S);
            const slit = makeMesh(`obelisk_upper_slit_${tag}_${si + 1}`, slitGeo, matGlow, false);
            slit.position.set(sxPos, sy, 0);
            animGroup.add(slit);
        }
    }
    sideChannelGeo.dispose(); slitGeo.dispose(); clampGeo.dispose();

    // Front & back upper energy slits
    const fbSlitGeo = makeRoundedBox(0.14 * S, 0.54 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        for (let si = 0; si < 2; si++) {
            const u = 0.32 + si * 0.34;
            const sy = upperBaseY + L.upperH * u;
            const szPos = sz * (L.upperW * 0.5 * (1 - 0.36 * u) + 0.02 * S);
            const slit = makeMesh(`obelisk_fb_slit_${tag}_${si + 1}`, fbSlitGeo, matGlow, false);
            slit.position.set(0, sy, szPos);
            animGroup.add(slit);
        }
    }
    fbSlitGeo.dispose();

    // Helical alien alloy ribbon hugging the upper monolith
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.upperW * 0.58) * (1 - 0.36 * t) + 0.045 * S,
        upperBaseY + 0.22 * S,
        neckY - 0.14 * S,
        { turns: 1.25, samples: 28, thickness: 0.07 * S, width: 0.18 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('obelisk_helical_ribbon', ribbonGeo, matAlloy)));
    ribbonGeo.dispose();

    // 5. Apex Resonance Core (core_pivot) & Faceted Pyramidion Crown
    const coreCenterY = neckY + 0.22 * S + L.coreChamberH * 0.5;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.85 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.28 * S, 0)));
    coreGeo.scale(0.85, 1.35, 0.85);
    const coreCrystal = markNamedPart(makeMesh('obelisk_resonance_core', coreGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const capBaseY = neckY + 0.22 * S + L.coreChamberH;
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.upperW * 0.44, L.capH, 4)));
    capGeo.rotateY(Math.PI * 0.25);
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion_cap', capGeo, matAlloy));
    pyramidion.position.set(0, capBaseY + L.capH * 0.5 - 0.06 * S, 0);
    animGroup.add(pyramidion);
    capGeo.dispose();

    for (let ti = 0; ti < 4; ti++) {
        const ang = ti * Math.PI * 0.5 + Math.PI * 0.25;
        const rBot = L.upperW * 0.36;
        const rTop = L.upperW * 0.24;
        makeStrutBetween(
            `obelisk_apex_tine_${ti + 1}`,
            [Math.sin(ang) * rBot, neckY + 0.14 * S, Math.cos(ang) * rBot],
            [Math.sin(ang) * rTop, capBaseY + 0.18 * S, Math.cos(ang) * rTop],
            [0.065 * S, 0.048 * S], matTrim, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 6. Hero Asymmetry: Side Alien Relay Pylon (+X) & Porous Exoplanet Arch Rock (-X)
    const pylonX = L.rPlinth2 * 0.72;
    const pylonZ = 0.28 * S;
    const pylonBase = makeMesh('obelisk_relay_base', makeRoundedBox(0.42 * S, 0.34 * S, 0.42 * S, 0.04 * S, 2, 2.45), matTrim);
    pylonBase.position.set(pylonX, L.plinthTopY + 0.14 * S, pylonZ);
    animGroup.add(pylonBase);

    makeStrutBetween(
        'obelisk_relay_mast',
        [pylonX, L.plinthTopY + 0.24 * S, pylonZ],
        [pylonX + 0.18 * S, L.plinthTopY + 2.35 * S, pylonZ + 0.08 * S],
        [0.08 * S, 0.045 * S], matAlloy, { parent: animGroup, embed: 0.04 * S }
    );
    makeStrutBetween(
        'obelisk_relay_brace',
        [L.shaftW * 0.42, L.shaftBaseY + 1.35 * S, pylonZ * 0.5],
        [pylonX + 0.10 * S, L.plinthTopY + 1.55 * S, pylonZ + 0.04 * S],
        0.042 * S, matTrim, { parent: animGroup, embed: 0.04 * S }
    );

    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.06 * S, 0.01 * S],
        [0.24 * S, 0.09 * S],
        [0.34 * S, 0.22 * S],
        [0.30 * S, 0.24 * S],
        [0.14 * S, 0.11 * S],
        [0, 0.06 * S]
    ], 14);
    const relayDish = markNamedPart(makeMesh('obelisk_relay_dish', dishGeo, matAlloy));
    relayDish.position.set(pylonX + 0.18 * S, L.plinthTopY + 2.36 * S, pylonZ + 0.08 * S);
    relayDish.rotation.set(0.45, 0.35, -0.35);
    animGroup.add(relayDish);
    dishGeo.dispose();

    const relayEmitter = makeMesh('obelisk_relay_emitter', new THREE.SphereGeometry(0.085 * S, 10, 8), matGlow, false);
    relayEmitter.position.set(pylonX + 0.24 * S, L.plinthTopY + 2.50 * S, pylonZ + 0.18 * S);
    animGroup.add(relayEmitter);

    const rockArchGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.36 * S, 0.04 * S, -0.18 * S], b: [-0.14 * S, 0.62 * S, 0.06 * S], r: 0.24 * S },
        { op: 'add', a: [-0.14 * S, 0.62 * S, 0.06 * S], b: [0.34 * S, 0.04 * S, 0.18 * S], r: 0.22 * S },
        { op: 'sub', pos: [0, 0.16 * S, 0], r: 0.24 * S }
    ], { resolution: 18, blend: 0.12 * S, noiseAmp: 0.025 * S, noiseFreq: 3.5, seed: 17 })));
    const exoArch = markNamedPart(makeMesh('obelisk_exo_rock_arch', rockArchGeo, matSoil));
    exoArch.position.set(-L.rPlinth2 * 0.68, L.plinthTopY - 0.04 * S, -0.42 * S);
    exoArch.rotation.y = 0.55;
    animGroup.add(exoArch);
    rockArchGeo.dispose();

    // 7. Structure Knob 1: Optional Floating Alien Halo Rings & Orbiting Shards
    if (hasFloatingHalo) {
        const haloPivot = mountPivotAtLocal('halo_pivot', animGroup, [0, upperBaseY + L.upperH * 0.58, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.08 * S, bobHz: 0.6 }
        });

        const buildHaloRing = (name, rRing, rTube, tiltX, tiltZ, mat) => {
            const pts = [];
            const segs = 16;
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2;
                pts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
            }
            const ringGeo = makeTaperedTube(pts, rTube, 24, 6, { closed: true, profile: 'rect', aspect: 0.55 });
            const ring = markNamedPart(makeMesh(name, ringGeo, mat));
            ring.rotation.set(tiltX, 0, tiltZ);
            ring.userData.allowFloat = true;
            haloPivot.add(ring);
            ringGeo.dispose();
            return ring;
        };

        const rOuterHalo = L.upperW * 1.12;
        const rInnerHalo = L.upperW * 0.86;
        buildHaloRing('obelisk_halo_ring_outer', rOuterHalo, 0.075 * S, 0.24, -0.14, matAlloy);
        buildHaloRing('obelisk_halo_ring_inner', rInnerHalo, 0.052 * S, -0.28, 0.18, matTrim);

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * S, 0)));
        for (let ni = 0; ni < 4; ni++) {
            const ang = (ni / 4) * Math.PI * 2;
            const node = makeMesh(`obelisk_halo_node_${ni + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * rOuterHalo, Math.sin(ang) * rOuterHalo * 0.22, Math.sin(ang) * rOuterHalo);
            node.userData.allowFloat = true;
            haloPivot.add(node);
        }
        nodeGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.13 * S, 0.62 * S, 5)));
        for (const sx of [-1, 1]) {
            const shard = makeMesh(`obelisk_float_shard_${sx > 0 ? 'l' : 'r'}`, shardGeo, matCrystal);
            shard.position.set(sx * (L.upperW * 0.96), 0.42 * S, sx * 0.22 * S);
            shard.rotation.z = -sx * 0.22;
            shard.userData.allowFloat = true;
            haloPivot.add(shard);
        }
        shardGeo.dispose();
    }

    // 8. Structure Knob 2: Bioluminescent Alien Crystal Clusters (Seated Inside Plinth Deck)
    if (crystalClusterCount > 0) {
        const clusterAngles = [0.72, -0.72, 2.38, -2.38, 1.52, -1.52];
        const mainCrysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.03 * S, 0.16 * S, 0.88 * S, 6)));
        const subCrysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.02 * S, 0.10 * S, 0.54 * S, 5)));
        const sockGeo = makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.03 * S, 1, 2.4);

        for (let ci = 0; ci < crystalClusterCount; ci++) {
            const ang = clusterAngles[ci % clusterAngles.length];
            const dist = L.rPlinth1 * 0.78;
            const cx = Math.sin(ang) * dist;
            const cz = Math.cos(ang) * dist;
            const baseY = L.plinthH1 - 0.02 * S;

            const sock = makeMesh(`obelisk_crystal_socket_${ci + 1}`, sockGeo, matPlinth);
            sock.position.set(cx, baseY + 0.05 * S, cz);
            sock.rotation.y = ang;
            animGroup.add(sock);

            const mainCrys = makeMesh(`obelisk_crystal_main_${ci + 1}`, mainCrysGeo, matCrystal);
            mainCrys.position.set(cx, baseY + 0.40 * S, cz);
            mainCrys.rotation.set((rand() - 0.5) * 0.24, ang, (rand() - 0.5) * 0.24);
            animGroup.add(mainCrys);

            const subCrys = makeMesh(`obelisk_crystal_sub_${ci + 1}`, subCrysGeo, matCrystal);
            subCrys.position.set(cx + Math.cos(ang) * 0.14 * S, baseY + 0.24 * S, cz - Math.sin(ang) * 0.14 * S);
            subCrys.rotation.set(0.32, ang + 0.8, -0.26);
            animGroup.add(subCrys);
        }
        mainCrysGeo.dispose(); subCrysGeo.dispose(); sockGeo.dispose();
    }

    const apexTopY = capBaseY + L.capH;
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.rPlinth1 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, apexTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinth1, plinth2], { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerShaft, upperShaft, pyramidion], { name: 'col_obelisk_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}