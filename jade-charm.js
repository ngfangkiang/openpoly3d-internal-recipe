// Asset: jade_charm | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Imperial Jade Bi-Disc Charm with carved rosewood cradle, spinning spirit core, orbiting halo, and skinned silk tassel.
export const meta = {
    id: 'jade_charm',
    name: 'Imperial Jade Charm',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_talisman'],
    sceneTags: ['jade', 'charm', 'talisman', 'amulet', 'loot', 'pickup', 'east_asian', 'relic', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discRadius: { type: 'number', group: 'proportion', default: 0.155, min: 0.125, max: 0.185, step: 0.01 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Jade Charm', values: { rarity: 'epic', accentColor: '', discRadius: 0.155, hasSilkTassel: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Celadon Disc', values: { rarity: 'rare', accentColor: '', discRadius: 0.130, hasSilkTassel: false, hasOrbitRing: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Sovereign Bi-Disc', values: { rarity: 'legendary', accentColor: '', discRadius: 0.180, hasSilkTassel: true, hasOrbitRing: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Spirit-Lit Night Charm', values: { rarity: 'epic', accentColor: '#00E5FF', discRadius: 0.160, hasSilkTassel: true, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Tassel Relic', values: { rarity: 'legendary', accentColor: '#FF9E2C', discRadius: 0.155, hasSilkTassel: true, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'lacquer_relic_box', 'silk_lantern_charm', 'carved_jade_seal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, makeBonePivot, makeSkinnedTube,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discRadius = clamp(options.discRadius, 0.125, 0.185, 0.155);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, discRadius, hasSilkTassel, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { jade: '#5BB88A', jadeDeep: '#2F6F55', brass: '#C4A876', wood: '#5A3A28', silk: '#B83645', core: '#68F0C4' },
        epic: { jade: '#2EA36B', jadeDeep: '#1A5E42', brass: '#D4A24C', wood: '#4D2D1E', silk: '#C93B4B', core: '#38F2B8' },
        legendary: { jade: '#26A876', jadeDeep: '#16523C', brass: '#E6B84C', wood: '#3E2218', silk: '#D62F48', core: '#FFBE3B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rDisc = discRadius * S;
    const plinthH = 0.052 * S;
    const discCenterY = plinthH + rDisc + 0.024 * S;
    const rHole = rDisc * 0.36;
    const rSeal = 0.030 * S;
    const tasselX = rDisc * 0.96;
    const tasselTopY = discCenterY + rDisc * 0.32;

    const L = strictLayout({
        S, rDisc, rHole, plinthH, discCenterY, rSeal, tasselX, tasselTopY,
        discThick: 0.034 * S,
        discBevel: 0.008 * S,
        rCore: rHole * 0.54,
        rPlinth: rDisc * 0.76,
        rOrbitInner: rDisc + 0.064 * S,
        rOrbitOuter: rDisc + 0.078 * S,
        tasselLen: 0.145 * S,
        sealY: discCenterY + rDisc + 0.032 * S,
        knotY: discCenterY + rDisc + 0.080 * S
    });

    const matJade = makeMat('mat_jade_body', 'primary_surface', {
        color: pal.jade, roughness: 0.22, metalness: 0.06,
        clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matJadeDeep = makeMat('mat_jade_inlay', 'secondary_trim', {
        color: pal.jadeDeep, roughness: 0.30, metalness: 0.04, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_filigree', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matWood = makeMat('mat_rosewood_base', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matSilk = makeMat('mat_silk_cord', 'cloth_accent', {
        color: pal.silk, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_spirit_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_charm_seal_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.jadeDeep, primaryColor: pal.brass, accentColor: coreHex, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `700 ${Math.round(w * 0.34)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('福', w * 0.5, h * 0.53, w * 0.55);
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.0,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_jade_body) matByName.mat_jade_body.color.set(p.jade);
        if (matByName.mat_jade_inlay) matByName.mat_jade_inlay.color.set(p.jadeDeep);
        if (matByName.mat_brass_filigree) matByName.mat_brass_filigree.color.set(p.brass);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.brass);
        if (matByName.mat_rosewood_base) matByName.mat_rosewood_base.color.set(p.wood);
        if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.silk);
        if (matByName.mat_spirit_core) {
            matByName.mat_spirit_core.color.set(glow);
            setDayEmissive(matByName.mat_spirit_core, glow, 0.38);
            setNightEmissive(matByName.mat_spirit_core, glow, 1.45);
        }
        if (matByName.mat_charm_seal_decal) {
            setNightEmissive(matByName.mat_charm_seal_decal, glow, 0.55);
        }
    });

    // 1. Primary Silhouette: Scalloped Imperial Jade Bi-Disc with Central Aperture
    const discSegs = lodSeg(32, 20);
    const outerPts = [];
    for (let i = 0; i < discSegs; i++) {
        const a = (i / discSegs) * Math.PI * 2;
        const lobe = 1.0 + 0.045 * Math.cos(a * 8);
        outerPts.push([Math.cos(a) * L.rDisc * lobe, Math.sin(a) * L.rDisc * lobe]);
    }
    const holeSegs = lodSeg(20, 14);
    const holePts = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = -(i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
    }
    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.discThick, L.discBevel, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, holes: [holePts]
    }), 0.14);
    const discMesh = markNamedPart(makeMesh('jade_bi_disc', discGeo, matJade));
    discMesh.position.set(0, L.discCenterY, 0);
    animGroup.add(discMesh);
    discGeo.dispose();

    // Inner deep-jade aperture collar
    const collarHalfZ = L.discThick * 0.5 + L.discBevel + 0.004 * S;
    const innerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHole * 0.94, -collarHalfZ], [L.rHole * 1.14, -collarHalfZ],
        [L.rHole * 1.18, -collarHalfZ * 0.72], [L.rHole * 1.18, collarHalfZ * 0.72],
        [L.rHole * 1.14, collarHalfZ], [L.rHole * 0.94, collarHalfZ], [L.rHole * 0.94, -collarHalfZ]
    ], lodSeg(20, 14)));
    const innerCollarMesh = makeMesh('jade_inner_collar', innerCollarGeo, matJadeDeep);
    innerCollarMesh.position.set(0, L.discCenterY, 0);
    innerCollarMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(innerCollarMesh);
    innerCollarGeo.dispose();

    // 2. Secondary Hardware: Gilded Outer Rim Bezel & 4 Cardinal Ruyi-Cloud Clasps
    const bezelPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const r = L.rDisc * (1.0 + 0.045 * Math.cos(a * 8)) + 0.004 * S;
        bezelPts.push([Math.cos(a) * r, L.discCenterY + Math.sin(a) * r, 0]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeTaperedTube(bezelPts, 0.011 * S, lodSeg(36, 24), 8, {
        closed: true, profile: 'd_trim', aspect: 1.45, normalHint: [0, 0, 1]
    }));
    animGroup.add(markNamedPart(makeMesh('brass_outer_bezel', bezelGeo, matBrass)));
    bezelGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, L.discThick + L.discBevel * 2 + 0.012 * S, 0.008 * S, 2, 2.4));
    const claspSpecs = [
        ['brass_clasp_top', 0, L.discCenterY + L.rDisc - 0.002 * S, 0],
        ['brass_clasp_bottom', 0, L.discCenterY - L.rDisc + 0.002 * S, 0],
        ['brass_clasp_l', -L.rDisc + 0.002 * S, L.discCenterY, Math.PI * 0.5],
        ['brass_clasp_r', L.rDisc - 0.002 * S, L.discCenterY, Math.PI * 0.5]
    ];
    for (const [cName, cx, cy, rz] of claspSpecs) {
        const m = makeMesh(cName, claspGeo, matBrass);
        m.position.set(cx, cy, 0);
        m.rotation.z = rz;
        animGroup.add(m);
    }
    claspGeo.dispose();

    // 8 Embedded Gilded Pearl Studs on Front (+Z) and Back (-Z) Solid Jade Lobes
    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const studR = (L.rDisc + L.rHole) * 0.52;
    const studZ = L.discThick * 0.5 + L.discBevel - 0.002 * S;
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const sx = Math.cos(a) * studR;
        const sy = L.discCenterY + Math.sin(a) * studR;
        const sf = makeMesh(`jade_rim_stud_f_${i + 1}`, studGeo, matBrass);
        sf.position.set(sx, sy, studZ);
        animGroup.add(sf);
        const sb = makeMesh(`jade_rim_stud_b_${i + 1}`, studGeo, matBrass);
        sb.position.set(sx, sy, -studZ);
        animGroup.add(sb);
    }
    studGeo.dispose();

    // 3. Top Crown Seal Medallion (Solid Front & Back Circular Decals) + Auspicious Silk Knot
    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rSeal, -0.014 * S], [L.rSeal * 1.06, -0.008 * S],
        [L.rSeal * 1.06, 0.008 * S], [L.rSeal, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(18, 12)));
    const sealMesh = markNamedPart(makeMesh('crown_seal_medallion', sealGeo, matBrass));
    sealMesh.position.set(0, L.sealY, 0);
    sealMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const decalSize = L.rSeal * 1.72;
    mountSurfaceDecal('crown_seal_decal_front', sealMesh, matSealDecal, [decalSize, decalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('crown_seal_decal_back', sealMesh, matSealDecal, [decalSize, decalSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const knotCoreGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.026 * S, 0.010 * S, 2, 2.3);
    const knotCore = markNamedPart(makeMesh('top_silk_knot_core', knotCoreGeo, matSilk));
    knotCore.position.set(0, L.knotY, 0);
    knotCore.rotation.z = Math.PI * 0.25;
    animGroup.add(knotCore);
    knotCoreGeo.dispose();

    const loopPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const a = Math.PI * 0.15 + t * Math.PI * 0.70;
        loopPts.push([Math.cos(a) * 0.024 * S, L.knotY + 0.012 * S + Math.sin(a) * 0.048 * S, 0]);
    }
    const loopGeo = makeTaperedTube(loopPts, 0.007 * S, 12, 8, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('top_silk_knot_loop', loopGeo, matSilk));
    loopGeo.dispose();

    const topBeadGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 0.85, seed: 11 });
    const topBead = makeMesh('top_jade_bead', topBeadGeo, matJade);
    topBead.position.set(0, L.knotY + 0.026 * S, 0);
    animGroup.add(topBead);
    topBeadGeo.dispose();

    // 4. Spinning Inner Spirit Core (core_pivot) with Vertical Brass Spindle Pins
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.discCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: roleProfile.idleMotion?.spinRpm || 18, spinAxis: 'y' }
    });
    markNamedPart(corePivot);

    const coreRaw = makeLatheProfile([
        [0, -L.rCore * 1.25], [L.rCore, 0], [0, L.rCore * 1.25]
    ], 6);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw), 0.22);
    corePivot.add(markNamedPart(makeMesh('spirit_core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const coreBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.96, -0.006 * S], [L.rCore * 1.18, -0.004 * S],
        [L.rCore * 1.18, 0.004 * S], [L.rCore * 0.96, 0.006 * S]
    ], 12));
    corePivot.add(makeMesh('spirit_core_band', coreBandGeo, matBrass));
    coreBandGeo.dispose();

    makeStrutBetween('core_spindle_top',
        [0, L.discCenterY + L.rCore * 1.12, 0],
        [0, L.discCenterY + L.rHole + 0.008 * S, 0],
        0.005 * S, matBrass, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween('core_spindle_bot',
        [0, L.discCenterY - L.rCore * 1.12, 0],
        [0, L.discCenterY - L.rHole - 0.008 * S, 0],
        0.005 * S, matBrass, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
    );

    // 5. Carved Rosewood Display Plinth & Cradle Horns (Zero Floor Lift)
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 1.04, L.plinthH * 0.26],
        [L.rPlinth * 0.92, L.plinthH * 0.45], [L.rPlinth * 0.96, L.plinthH * 0.78],
        [L.rPlinth * 0.84, L.plinthH], [0, L.plinthH]
    ], lodSeg(22, 16), [1.22, 1.0, 0.72]));
    const plinthMesh = markNamedPart(makeMesh('plinth_rosewood_base', plinthGeo, matWood));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.93, L.plinthH * 0.36], [L.rPlinth * 1.02, L.plinthH * 0.40],
        [L.rPlinth * 1.02, L.plinthH * 0.56], [L.rPlinth * 0.93, L.plinthH * 0.60]
    ], lodSeg(22, 16), [1.22, 1.0, 0.72]));
    animGroup.add(makeMesh('plinth_brass_trim', plinthTrimGeo, matBrass));
    plinthTrimGeo.dispose();

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.058 * S, 0.009 * S, 2, 2.3));
    const saddleMesh = makeMesh('plinth_cradle_center', saddleGeo, matWood);
    saddleMesh.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const hornPts = [
            [sgn * L.rPlinth * 0.66, L.plinthH * 0.65, 0],
            [sgn * L.rPlinth * 0.72, L.plinthH + 0.036 * S, 0],
            [sgn * L.rDisc * 0.54, L.discCenterY - L.rDisc * 0.78, 0]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.018 * S, 0.015 * S, 0.012 * S], 10, 8, {
            profile: 'round', capEnds: true
        }));
        animGroup.add(makeMesh(`plinth_cradle_${sideTag}`, hornGeo, matWood));
        hornGeo.dispose();
    }

    // 6. Optional Structure: Asymmetric Side Braided Silk Cord & Skinned Tassel (tassel_pivot -> tassel_1..3_bone)
    if (hasSilkTassel) {
        const cordPts = [
            [L.rDisc * 0.76, L.discCenterY + L.rDisc * 0.60, 0],
            [L.rDisc * 0.94, L.discCenterY + L.rDisc * 0.54, 0],
            [L.tasselX, L.tasselTopY + 0.012 * S, 0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.006 * S, 10, 8, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('tassel_anchor_cord', cordGeo, matSilk));
        cordGeo.dispose();

        const sideBeadGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 23 });
        const sideBead = makeMesh('tassel_jade_bead', sideBeadGeo, matJade);
        sideBead.position.set(L.tasselX, L.tasselTopY + 0.012 * S, 0);
        animGroup.add(sideBead);
        sideBeadGeo.dispose();

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.012 * S], [0.011 * S, 0.012 * S], [0.017 * S, -0.012 * S], [0, -0.012 * S]
        ], 12));
        const bellMesh = makeMesh('tassel_brass_bell', bellGeo, matBrass);
        bellMesh.position.set(L.tasselX, L.tasselTopY - 0.004 * S, 0);
        animGroup.add(bellMesh);
        bellGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.tasselX, L.tasselTopY - 0.010 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        });
        markNamedPart(tasselPivot);

        const tasselPts = [
            [0, 0, 0],
            [0.004 * S, -L.tasselLen * 0.35, 0.003 * S],
            [0.008 * S, -L.tasselLen * 0.72, 0.002 * S],
            [0.010 * S, -L.tasselLen, 0]
        ];
        const tasselRadii = [0.013 * S, 0.016 * S, 0.018 * S, 0.011 * S];
        const tasselRig = makeSkinnedTube('charm_silk_tassel', tasselPts, tasselRadii, matSilk, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            pinRoot: true, tubularSeg: 14, radialSeg: 10
        });
        for (const bone of tasselRig.bones) {
            registerJoint(bone, {
                role: 'cloth_chain', kind: 'skinned_bone', axes: ['x', 'z'],
                limitsDeg: { x: [-24, 24], z: [-24, 24] }
            });
        }
    }

    // 7. Optional Structure: Orbiting Gilded Cloud Halo Ring (ring_1_pivot, strictly outside disc + tassel)
    if (hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.discCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });
        markNamedPart(ring1Pivot);

        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.30, 0, -0.22] });
        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOrbitInner, -0.006 * S], [L.rOrbitOuter, -0.005 * S],
            [L.rOrbitOuter, 0.005 * S], [L.rOrbitInner, 0.006 * S], [L.rOrbitInner, -0.006 * S]
        ], lodSeg(32, 22)));
        const haloMesh = markNamedPart(makeMesh('orbit_gilded_ring', haloGeo, matRing));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const orbBeadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const rMid = (L.rOrbitInner + L.rOrbitOuter) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5) * Math.PI;
            const orb = makeMesh(`orbit_spirit_bead_${i + 1}`, orbBeadGeo, i % 2 === 0 ? matCore : matBrass, false);
            orb.position.set(Math.cos(a) * rMid, 0, Math.sin(a) * rMid);
            orb.userData.allowFloat = true;
            ringOffset.add(orb);
        }
        orbBeadGeo.dispose();
    }

    // 8. Standard Pickup Socket & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.discCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(discMesh, { name: 'col_charm_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(plinthMesh, { name: 'col_charm_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}