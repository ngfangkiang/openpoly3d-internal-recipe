// Asset: pear_shaped_biwa | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Japanese pear-shaped lute (Biwa) with vaulted lacquer bowl, maki-e pickguard,
// bent-back ebio pegbox, optional 4/5-string setup, lacquered biwa-tate stand, bachi & silk tassel.

export const meta = {
    id: 'pear_shaped_biwa',
    name: 'Pear-Shaped Biwa',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'cultural_prop'],
    sceneTags: ['biwa', 'lute', 'instrument', 'music', 'japanese', 'stage', 'wood', 'lacquer', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urushi_vermilion', options: ['urushi_vermilion', 'kuwa_mulberry', 'kuro_obsidian'] },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.40, step: 0.03 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        stringCount: { type: 'select', group: 'structure', default: '4_heike', options: ['4_heike', '5_chikuzen'] },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasBachiAndTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Urushi Vermilion Heike Biwa',
            values: { colorway: 'urushi_vermilion', bodyWidth: 0.34, scale: 1.0, stringCount: '4_heike', hasDisplayStand: true, hasBachiAndTassel: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Cushion Biwa',
            values: { colorway: 'kuwa_mulberry', bodyWidth: 0.28, scale: 0.85, stringCount: '4_heike', hasDisplayStand: false, hasBachiAndTassel: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand 5-String Concert Biwa',
            values: { colorway: 'urushi_vermilion', bodyWidth: 0.40, scale: 1.15, stringCount: '5_chikuzen', hasDisplayStand: true, hasBachiAndTassel: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Stage Recital',
            values: { colorway: 'kuro_obsidian', bodyWidth: 0.34, scale: 1.0, stringCount: '5_chikuzen', hasDisplayStand: true, hasBachiAndTassel: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mulberry Cushion & Bachi',
            values: { colorway: 'kuwa_mulberry', bodyWidth: 0.37, scale: 1.0, stringCount: '5_chikuzen', hasDisplayStand: false, hasBachiAndTassel: true, nightMode: false }
        }
    },
    relatedAssets: ['koto_concert_zither', 'taiko_stage_drum', 'shakuhachi_bamboo_stand', 'lacquer_music_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, makeSkinnedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urushi_vermilion', 'kuwa_mulberry', 'kuro_obsidian'], 'urushi_vermilion');
    const bodyWidth = clamp(options.bodyWidth, 0.28, 0.40, 0.34);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const stringCount = pick(options.stringCount, ['4_heike', '5_chikuzen'], '4_heike');
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasBachiAndTassel = options.hasBachiAndTassel !== undefined ? Boolean(options.hasBachiAndTassel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, bodyWidth, scale: S, stringCount, hasDisplayStand, hasBachiAndTassel, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urushi_vermilion: {
            soundboard: '#CFA063', lacquer: '#8E2428', ebony: '#28221F',
            leather: '#4B2820', brass: '#D4A24C', ivory: '#F4EAD5',
            velvet: '#7A1F28', tassel: '#C93B4B', glow: '#FF9E2C', decalBg: '#3D1E19'
        },
        kuwa_mulberry: {
            soundboard: '#C68F4E', lacquer: '#5C3720', ebony: '#332219',
            leather: '#3E2A1E', brass: '#C89842', ivory: '#F6EEDF',
            velvet: '#2A4A6E', tassel: '#2F5DA8', glow: '#FFD07A', decalBg: '#342218'
        },
        kuro_obsidian: {
            soundboard: '#DEC7A0', lacquer: '#23262E', ebony: '#1A1C22',
            leather: '#2C2129', brass: '#DEC88B', ivory: '#F8F3E8',
            velvet: '#8F2438', tassel: '#C93B4B', glow: '#5CE1E6', decalBg: '#1D1821'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.urushi_vermilion;
    const numStrings = stringCount === '5_chikuzen' ? 5 : 4;
    const numFrets = numStrings;

    const L = strictLayout({
        S,
        bodyW: bodyWidth * S,
        bodyH: 0.58 * S,
        bodyD: 0.088 * S,
        sbThick: 0.014 * S,
        neckH: 0.24 * S,
        neckWBot: 0.056 * S,
        neckWTop: 0.042 * S,
        neckD: 0.032 * S,
        pegboxLen: 0.145 * S,
        pegboxBendX: -0.96,
        biwaTiltX: hasDisplayStand ? -0.14 : -0.18,
        biwaBaseY: hasDisplayStand ? 0.135 * S : 0.048 * S,
        biwaBaseZ: 0.02 * S,
        standW: (bodyWidth + 0.12) * S,
        standD: 0.34 * S,
        standPostH: 0.78 * S,
        cushionW: (bodyWidth + 0.10) * S,
        cushionD: 0.28 * S,
        cushionH: 0.068 * S,
        numStrings,
        numFrets
    });

    const matSoundboard = makeMat('mat_biwa_soundboard', 'wood_natural', {
        color: pal.soundboard, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matLacquer = makeMat('mat_biwa_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.26, metalness: 0.08,
        clearcoat: 0.78, clearcoatRoughness: 0.18, hdrClearcoat: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matEbony = makeMat('mat_biwa_ebony', 'secondary_trim', {
        color: pal.ebony, roughness: 0.58, metalness: 0.04, microKind: 'wood'
    });
    const matLeather = makeMat('mat_biwa_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_biwa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_biwa_ivory', 'organic_skin', {
        color: pal.ivory, roughness: 0.36, metalness: 0.02, microKind: 'horn_bone'
    });
    const matVelvet = makeMat('mat_biwa_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matTassel = makeMat('mat_biwa_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_biwa_stage_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.06,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matMakieDecal = makeCanvasDecal('mat_biwa_makie_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(3, w * 0.012);
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);

        // Stylized gold maki-e seigaiha waves along the lower band
        ctx.strokeStyle = '#E6BC65';
        ctx.lineWidth = Math.max(2, w * 0.007);
        const cols = 7;
        const stepX = (w * 0.88) / cols;
        for (let row = 0; row < 2; row++) {
            const cy = h * (0.76 - row * 0.16);
            for (let c = 0; c <= cols; c++) {
                const cx = w * 0.06 + c * stepX + (row % 2 === 1 ? stepX * 0.5 : 0);
                for (let r = 1; r <= 3; r++) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, r * stepX * 0.22, Math.PI * 1.05, Math.PI * 1.95);
                    ctx.stroke();
                }
            }
        }

        // Golden full moon & drifting cloud band
        ctx.fillStyle = '#F3D27A';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.34, h * 0.16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.14, h * 0.30, w * 0.36, h * 0.07);
        ctx.fillRect(w * 0.22, h * 0.41, w * 0.28, h * 0.06);

        // Gold dust flecks
        ctx.fillStyle = '#FFE8A3';
        for (let i = 0; i < 18; i++) {
            const fx = w * (0.10 + ((i * 37) % 80) * 0.01);
            const fy = h * (0.16 + ((i * 53) % 66) * 0.01);
            ctx.beginPath();
            ctx.arc(fx, fy, w * 0.006, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.24, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('mat_biwa_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241D18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2D488';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BIWA · 琵琶', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urushi_vermilion;
        if (matByName.mat_biwa_soundboard) matByName.mat_biwa_soundboard.color.set(p.soundboard);
        if (matByName.mat_biwa_lacquer) matByName.mat_biwa_lacquer.color.set(p.lacquer);
        if (matByName.mat_biwa_ebony) matByName.mat_biwa_ebony.color.set(p.ebony);
        if (matByName.mat_biwa_leather) matByName.mat_biwa_leather.color.set(p.leather);
        if (matByName.mat_biwa_brass) matByName.mat_biwa_brass.color.set(p.brass);
        if (matByName.mat_biwa_ivory) matByName.mat_biwa_ivory.color.set(p.ivory);
        if (matByName.mat_biwa_velvet) matByName.mat_biwa_velvet.color.set(p.velvet);
        if (matByName.mat_biwa_tassel) matByName.mat_biwa_tassel.color.set(p.tassel);
        if (matByName.mat_biwa_stage_glow) {
            matByName.mat_biwa_stage_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_biwa_stage_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_biwa_stage_glow, p.glow, 1.55);
        }
    });

    // ---- Pear-Shaped Biwa Assembly (Tilted for Stage Display) ----
    const biwaAssembly = makeGroup('biwa_instrument_assembly');
    biwaAssembly.position.set(0, L.biwaBaseY, L.biwaBaseZ);
    biwaAssembly.rotation.x = L.biwaTiltX;
    animGroup.add(biwaAssembly);

    const pearStationsData = [
        { u: 0.00, w: 0.02, d: 0.04 },
        { u: 0.05, w: 0.44, d: 0.46 },
        { u: 0.13, w: 0.76, d: 0.76 },
        { u: 0.24, w: 0.95, d: 0.94 },
        { u: 0.35, w: 1.00, d: 1.00 },
        { u: 0.48, w: 0.92, d: 0.94 },
        { u: 0.62, w: 0.74, d: 0.80 },
        { u: 0.76, w: 0.52, d: 0.64 },
        { u: 0.88, w: 0.31, d: 0.48 },
        { u: 0.95, w: 0.20, d: 0.39 },
        { u: 1.00, w: 0.16, d: 0.35 }
    ];

    const evalPearHalfW = (u) => {
        const uu = clamp(u, 0, 1, 0.5);
        for (let i = 0; i < pearStationsData.length - 1; i++) {
            const a = pearStationsData[i], b = pearStationsData[i + 1];
            if (uu >= a.u && uu <= b.u) {
                const k = (uu - a.u) / Math.max(1e-5, b.u - a.u);
                return (a.w + (b.w - a.w) * k) * L.bodyW * 0.5;
            }
        }
        return pearStationsData[pearStationsData.length - 1].w * L.bodyW * 0.5;
    };

    // Vaulted D-section cross-section for the lacquer bowl (front flat at +0.02, deep convex vault to -1.0)
    const bowlProfile = [];
    const ringSegs = lodSeg(18, 12);
    for (let i = 0; i < ringSegs; i++) {
        const ang = (i / ringSegs) * Math.PI * 2;
        const px = Math.cos(ang);
        const rawZ = Math.sin(ang);
        const pz = rawZ >= 0 ? rawZ * 0.04 : rawZ * 1.0;
        bowlProfile.push([px, pz]);
    }

    const bowlPath = pearStationsData.map((st) => [0, st.u * L.bodyH, 0]);
    const bowlStations = pearStationsData.map((st) => ({
        t: st.u,
        profile: bowlProfile,
        scaleX: Math.max(0.004 * S, st.w * L.bodyW * 0.5),
        scaleY: Math.max(0.004 * S, st.d * L.bodyD)
    }));
    const bowlGeo = makeLoftSurface(bowlPath, bowlStations, {
        tubularSeg: lodSeg(18, 12), radialSeg: ringSegs,
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bowlMesh = markNamedPart(makeMesh('biwa_lacquer_bowl', bowlGeo, matLacquer));
    biwaAssembly.add(bowlMesh);

    // Sculpted pear-shaped front soundboard (hara) sitting cleanly proud of the bowl front
    const pearOutline2D = [];
    for (let i = 1; i < pearStationsData.length; i++) {
        const st = pearStationsData[i];
        pearOutline2D.push([st.w * L.bodyW * 0.485, st.u * L.bodyH]);
    }
    for (let i = pearStationsData.length - 1; i >= 1; i--) {
        const st = pearStationsData[i];
        pearOutline2D.push([-st.w * L.bodyW * 0.485, st.u * L.bodyH]);
    }
    pearOutline2D.push([0, 0.008 * S]);

    const sbGeo = makeBeveledExtrude(pearOutline2D, L.sbThick, 0.0035 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    });
    const sbMesh = markNamedPart(makeMesh('biwa_soundboard', sbGeo, matSoundboard));
    sbMesh.position.set(0, 0, L.sbThick * 0.5 + 0.003 * S);
    biwaAssembly.add(sbMesh);
    const sbFrontZ = L.sbThick + 0.003 * S;

    // Perimeter rim binding tube framing the pear silhouette
    const rimPts = pearOutline2D.map(([px, py]) => [px * 1.015, py, sbFrontZ - 0.004 * S]);
    const rimGeo = makeTaperedTube(rimPts, 0.0048 * S, lodSeg(30, 18), lodSeg(8, 6), { closed: true });
    const rimMesh = markNamedPart(makeMesh('biwa_rim_binding', rimGeo, matEbony));
    biwaAssembly.add(rimMesh);

    // Decorative leather pickguard band (bachikawa) across the lower-mid pear belly
    const bkY0 = 0.27 * L.bodyH;
    const bkY1 = 0.45 * L.bodyH;
    const bkW0 = evalPearHalfW(0.27) * 0.94;
    const bkWm = evalPearHalfW(0.36) * 0.95;
    const bkW1 = evalPearHalfW(0.45) * 0.94;
    const bkPts = [
        [-bkW0, bkY0], [bkW0, bkY0],
        [bkWm, 0.36 * L.bodyH], [bkW1, bkY1],
        [-bkW1, bkY1], [-bkWm, 0.36 * L.bodyH]
    ];
    const bkThick = 0.007 * S;
    const bkGeo = makeBeveledExtrude(bkPts, bkThick, 0.002 * S, { axis: 'z', bevelSegments: 2 });
    const bkMesh = markNamedPart(makeMesh('biwa_bachikawa_guard', bkGeo, matLeather));
    bkMesh.position.set(0, 0, sbFrontZ + bkThick * 0.5 - 0.001 * S);
    biwaAssembly.add(bkMesh);

    // Gold maki-e artwork decal mounted cleanly onto the bachikawa front face
    mountSurfaceDecal('biwa_makie_artwork', bkMesh, matMakieDecal, [bkW1 * 1.72, (bkY1 - bkY0) * 0.82], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: biwaAssembly
    });

    // Twin crescent-moon soundholes (hangetsu) on the upper soundboard
    const crescentPts = [
        [0.000, -0.022 * S], [0.011 * S, -0.016 * S], [0.016 * S, 0.0],
        [0.011 * S, 0.016 * S], [0.000, 0.022 * S], [0.005 * S, 0.010 * S],
        [0.007 * S, 0.0], [0.005 * S, -0.010 * S]
    ];
    const cresGeo = makeBeveledExtrude(crescentPts, 0.0045 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 });
    const cresTrimGeo = makeBeveledExtrude(
        crescentPts.map(([x, y]) => [x * 1.18, y * 1.12]),
        0.003 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
    );
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * L.bodyW * 0.21;
        const hy = 0.58 * L.bodyH;
        const holeMesh = makeMesh(`biwa_hangetsu_${tag}`, cresGeo, matEbony);
        holeMesh.position.set(hx, hy, sbFrontZ + 0.0025 * S);
        holeMesh.rotation.z = sgn > 0 ? 0.22 : Math.PI - 0.22;
        const trimMesh = makeMesh(`biwa_hangetsu_trim_${tag}`, cresTrimGeo, matBrass);
        trimMesh.position.set(hx, hy, sbFrontZ + 0.001 * S);
        trimMesh.rotation.z = holeMesh.rotation.z;
        biwaAssembly.add(holeMesh, trimMesh);
    }
    cresGeo.dispose();
    cresTrimGeo.dispose();

    // Sculpted lower bridge / tailpiece (fukuju)
    const bridgeY = 0.165 * L.bodyH;
    const bridgeW = L.bodyW * 0.34;
    const bridgeH = 0.028 * S;
    const bridgeD = 0.024 * S;
    const bridgeMesh = markNamedPart(makeMesh(
        'biwa_bridge_fukuju',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, bridgeH, bridgeD, 0.005 * S, 2, 2.5, 0.86)),
        matEbony
    ));
    bridgeMesh.position.set(0, bridgeY, sbFrontZ + bridgeD * 0.5 - 0.003 * S);
    const saddleMesh = makeMesh(
        'biwa_bridge_saddle',
        makeRoundedBox(bridgeW * 0.88, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5),
        matIvory
    );
    saddleMesh.position.set(0, bridgeY + bridgeH * 0.36, sbFrontZ + bridgeD - 0.002 * S);
    biwaAssembly.add(bridgeMesh, saddleMesh);

    // Brass endpin finial at bottom tip of pear
    const endpinGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0.004 * S], [0.012 * S, 0.014 * S], [0.008 * S, 0.024 * S], [0, 0.028 * S]
    ], lodSeg(10, 8));
    const endpinMesh = makeMesh('biwa_tail_endpin', endpinGeo, matBrass);
    endpinMesh.rotation.x = Math.PI;
    endpinMesh.position.set(0, 0.012 * S, -0.010 * S);
    biwaAssembly.add(endpinMesh);
    endpinGeo.dispose();

    // Back-3/4 Polish: Gold Kamon Medallion & Lacquer Spine Trim on vaulted back bowl (-Z)
    const backMedallionGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.005 * S], [0.028 * S, 0.009 * S], [0.014 * S, 0.011 * S], [0, 0.012 * S]
    ], lodSeg(16, 10));
    const backMedallion = markNamedPart(makeMesh('biwa_back_kamon_medallion', backMedallionGeo, matBrass));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, 0.36 * L.bodyH, -L.bodyD + 0.005 * S);
    biwaAssembly.add(backMedallion);
    backMedallionGeo.dispose();

    const spinePts = pearStationsData.slice(1, pearStationsData.length - 1).map((st) => [
        0, st.u * L.bodyH, -st.d * L.bodyD + 0.002 * S
    ]);
    const spineMesh = makeMesh('biwa_back_spine_inlay', makeTaperedTube(spinePts, 0.0038 * S, lodSeg(14, 10), 6), matBrass);
    biwaAssembly.add(spineMesh);

    // ---- Neck (Sao) & Raised Frets (Ji) ----
    const neckBaseY = L.bodyH - 0.025 * S;
    const neckTopY = L.bodyH + L.neckH;
    const neckMesh = markNamedPart(makeMesh(
        'biwa_neck_sao',
        bakeConvexEdgeHighlight(makeRoundedBox(L.neckWBot, L.neckH + 0.035 * S, L.neckD, 0.008 * S, 2, 2.5, L.neckWTop / L.neckWBot)),
        matEbony
    ));
    neckMesh.position.set(0, neckBaseY + (L.neckH + 0.035 * S) * 0.5 - 0.005 * S, 0.002 * S);
    biwaAssembly.add(neckMesh);

    const neckCollar = makeMesh(
        'biwa_neck_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.neckWBot * 1.18, 0.020 * S, L.neckD * 1.16, 0.005 * S, 2, 2.5)),
        matBrass
    );
    neckCollar.position.set(0, L.bodyH + 0.004 * S, 0.002 * S);
    biwaAssembly.add(neckCollar);

    // Tall chunky Biwa frets (ji) spanning upper soundboard and neck
    const fretStartY = L.bodyH - 0.055 * S;
    const fretEndY = neckTopY - 0.038 * S;
    const fretBaseZ = L.neckD * 0.5 + 0.002 * S;
    for (let i = 0; i < L.numFrets; i++) {
        const u = L.numFrets > 1 ? i / (L.numFrets - 1) : 0.5;
        const fy = fretStartY + u * (fretEndY - fretStartY);
        const fw = (0.068 - u * 0.022) * S;
        const fDepth = (0.020 - u * 0.004) * S;
        const fretBody = makeMesh(
            `biwa_fret_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.011 * S, fDepth, 0.003 * S, 1, 2.5, 0.82)),
            matEbony
        );
        fretBody.position.set(0, fy, fretBaseZ + fDepth * 0.5 - 0.003 * S);
        const fretCap = makeMesh(
            `biwa_fret_cap_${i + 1}`,
            makeRoundedBox(fw * 0.92, 0.0045 * S, 0.0045 * S, 0.0015 * S, 1, 2.5),
            matIvory
        );
        fretCap.position.set(0, fy, fretBaseZ + fDepth - 0.002 * S);
        biwaAssembly.add(fretBody, fretCap);
    }

    // Nut (kamikoma) at neck-to-pegbox bend
    const nutMesh = makeMesh(
        'biwa_nut_kamikoma',
        makeRoundedBox(L.neckWTop * 1.06, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matIvory
    );
    nutMesh.position.set(0, neckTopY - 0.006 * S, fretBaseZ + 0.004 * S);
    biwaAssembly.add(nutMesh);

    // ---- Bent-Back Pegbox (Ebio) & Turned Tuning Pegs (Tenju) ----
    const pegboxGroup = makeGroup('biwa_pegbox_ebio');
    pegboxGroup.position.set(0, neckTopY, -0.002 * S);
    pegboxGroup.rotation.x = L.pegboxBendX;
    biwaAssembly.add(pegboxGroup);

    const pegboxBody = markNamedPart(makeMesh(
        'biwa_pegbox_trough',
        makeRecessedPanel(L.neckWTop * 1.12, L.pegboxLen, L.neckD * 1.05, 0.009 * S, L.neckD * 0.56, 0.004 * S, { upAxis: '+z' }),
        matLacquer
    ));
    pegboxBody.position.set(0, L.pegboxLen * 0.5 - 0.008 * S, 0);
    pegboxGroup.add(pegboxBody);

    // Sculpted scroll finial (kashira) capping the ebio tip
    const finialGeo = makeBeveledExtrude([
        [-0.026 * S, 0], [0.026 * S, 0], [0.032 * S, 0.022 * S],
        [0.020 * S, 0.044 * S], [0, 0.052 * S], [-0.020 * S, 0.044 * S], [-0.032 * S, 0.022 * S]
    ], L.neckD * 0.96, 0.005 * S, { axis: 'z', bevelSegments: 2 });
    const finialMesh = markNamedPart(makeMesh('biwa_pegbox_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.pegboxLen - 0.014 * S, 0);
    pegboxGroup.add(finialMesh);

    // 4 or 5 Turned Wooden Tuning Pegs (Tenju) with Lotus Finials
    const pegLen = 0.088 * S;
    const pegGeo = makeLatheProfile([
        [0, 0], [0.0055 * S, 0], [0.0065 * S, pegLen * 0.52],
        [0.0125 * S, pegLen * 0.66], [0.009 * S, pegLen * 0.78],
        [0.0135 * S, pegLen * 0.92], [0.006 * S, pegLen], [0, pegLen]
    ], lodSeg(12, 8));
    const pegRingGeo = makeLatheProfile([
        [0, 0], [0.0095 * S, 0], [0.0105 * S, 0.008 * S], [0.0095 * S, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(10, 8));

    for (let i = 0; i < L.numStrings; i++) {
        const sideSgn = i % 2 === 0 ? 1 : -1;
        const sideIdx = Math.floor(i / 2);
        const py = (0.028 + sideIdx * 0.036 + (sideSgn < 0 ? 0.014 : 0)) * S;
        const peg = markNamedPart(makeMesh(`biwa_tuning_peg_${i + 1}`, pegGeo, matEbony));
        peg.position.set(sideSgn * (L.neckWTop * 0.44), py, 0);
        peg.rotation.z = sideSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const ring = makeMesh(`biwa_peg_collar_${i + 1}`, pegRingGeo, matBrass);
        ring.position.set(sideSgn * (L.neckWTop * 0.50), py, 0);
        ring.rotation.z = peg.rotation.z;
        pegboxGroup.add(peg, ring);
    }
    pegGeo.dispose();
    pegRingGeo.dispose();

    // Taut Silk Strings (Gen) from lower bridge over frets to pegbox nut
    const stringSpreadBot = bridgeW * 0.68;
    const stringSpreadTop = L.neckWTop * 0.62;
    const strZBot = sbFrontZ + bridgeD + 0.002 * S;
    const strZTop = fretBaseZ + 0.013 * S;
    for (let i = 0; i < L.numStrings; i++) {
        const u = L.numStrings > 1 ? i / (L.numStrings - 1) - 0.5 : 0;
        const xBot = u * stringSpreadBot;
        const xTop = u * stringSpreadTop;
        makeStrutBetween(
            `biwa_string_${i + 1}`,
            [xBot, bridgeY + bridgeH * 0.36, strZBot],
            [xTop, neckTopY - 0.004 * S, strZTop],
            0.0022 * S,
            matIvory,
            { parent: biwaAssembly, embed: 0.003 * S, radialSeg: 6 }
        );
    }

    // ---- Optional Silk Tassel (Fusa) & Fan-Shaped Bachi Plectrum ----
    if (hasBachiAndTassel) {
        const tasselAnchorX = L.neckWTop * 0.52;
        const tasselAnchorY = neckTopY - 0.012 * S;
        const tasselKnot = makeMesh(
            'biwa_tassel_knot',
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.020 * S, 0.007 * S, 2, 2.4)),
            matTassel
        );
        tasselKnot.position.set(tasselAnchorX + 0.010 * S, tasselAnchorY, -0.002 * S);
        const tasselBead = makeMesh(
            'biwa_tassel_bead',
            new THREE.SphereGeometry(0.011 * S, 8, 6),
            matBrass
        );
        tasselBead.position.set(tasselAnchorX + 0.018 * S, tasselAnchorY - 0.024 * S, -0.002 * S);
        biwaAssembly.add(tasselKnot, tasselBead);

        const tasselPts = [
            [tasselAnchorX + 0.018 * S, tasselAnchorY - 0.022 * S, -0.002 * S],
            [tasselAnchorX + 0.032 * S, tasselAnchorY - 0.078 * S, 0.004 * S],
            [tasselAnchorX + 0.040 * S, tasselAnchorY - 0.145 * S, 0.012 * S],
            [tasselAnchorX + 0.036 * S, tasselAnchorY - 0.205 * S, 0.018 * S]
        ];
        const tasselRadii = [0.006 * S, 0.012 * S, 0.017 * S, 0.011 * S];
        makeSkinnedTube('biwa_silk_tassel', tasselPts, tasselRadii, matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: biwaAssembly, pinRoot: true,
            tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(8, 6)
        });
    }

    // ---- Display Stand (Biwa-Tate) OR Compact Velvet Cushion Plinth ----
    const cosT = Math.cos(L.biwaTiltX);
    const sinT = Math.sin(L.biwaTiltX);
    const neckSupportYLocal = L.bodyH + 0.08 * S;
    const neckSupportZLocal = -L.neckD * 0.5 - 0.002 * S;
    const neckWorldY = L.biwaBaseY + neckSupportYLocal * cosT - neckSupportZLocal * sinT;
    const neckWorldZ = L.biwaBaseZ + neckSupportYLocal * sinT + neckSupportZLocal * cosT;

    if (hasDisplayStand) {
        const footW = 0.044 * S;
        const footH = 0.048 * S;
        const footX = L.standW * 0.42;

        // Sculpted arched trestle feet resting flat on y = 0
        const footProfile = [
            [-L.standD * 0.5, 0], [-L.standD * 0.36, 0], [-L.standD * 0.24, footH * 0.35],
            [L.standD * 0.24, footH * 0.35], [L.standD * 0.36, 0], [L.standD * 0.5, 0],
            [L.standD * 0.46, footH * 0.72], [L.standD * 0.30, footH],
            [-L.standD * 0.30, footH], [-L.standD * 0.46, footH * 0.72]
        ];
        const footGeo = makeBeveledExtrude(footProfile, footW, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const postBaseZ = neckWorldZ - 0.018 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matLacquer));
            foot.position.set(sgn * footX, 0, 0);
            animGroup.add(foot);

            // Vertical tapered upright post rising from trestle foot to upper neck yoke
            const postH = neckWorldY + 0.04 * S - footH * 0.6;
            const post = markNamedPart(makeMesh(
                `stand_upright_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, postH, 0.032 * S, 0.007 * S, 2, 2.5, 0.84)),
                matLacquer
            ));
            post.position.set(sgn * footX, footH * 0.6 + postH * 0.5, postBaseZ);
            const postCap = makeMesh(
                `stand_post_cap_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.020 * S, 0.038 * S, 0.006 * S, 2, 2.5)),
                matBrass
            );
            postCap.position.set(sgn * footX, neckWorldY + 0.042 * S, postBaseZ);
            animGroup.add(post, postCap);

            // Brass foot end caps
            for (const fz of [-1, 1]) {
                const toeCap = makeMesh(
                    `stand_toe_cap_${tag}_${fz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(footW + 0.006 * S, footH * 0.52, 0.026 * S, 0.004 * S, 1, 2.5),
                    matBrass
                );
                toeCap.position.set(sgn * footX, footH * 0.26, fz * (L.standD * 0.46));
                animGroup.add(toeCap);
            }
        }
        footGeo.dispose();

        // Lower horizontal stretcher beam & velvet biwa cradle
        const cradleY = L.biwaBaseY + 0.018 * S;
        const lowerBeam = markNamedPart(makeMesh(
            'stand_lower_stretcher',
            bakeConvexEdgeHighlight(makeRoundedBox(footX * 2 + 0.02 * S, 0.036 * S, 0.048 * S, 0.007 * S, 2, 2.5)),
            matLacquer
        ));
        lowerBeam.position.set(0, cradleY - 0.022 * S, L.biwaBaseZ - 0.015 * S);

        const velvetCradle = markNamedPart(makeMesh(
            'stand_velvet_cradle',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, 0.030 * S, 0.068 * S, 0.012 * S, 2, 2.3)),
            matVelvet
        ));
        velvetCradle.position.set(0, cradleY + 0.004 * S, L.biwaBaseZ - 0.008 * S);

        // Side struts tying lower stretcher to upright posts
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `stand_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * footX, cradleY - 0.022 * S, L.biwaBaseZ - 0.015 * S],
                [sgn * footX, cradleY - 0.022 * S, postBaseZ],
                0.014 * S, matLacquer, { parent: animGroup, embed: 0.014 * S }
            );
        }

        // Upper crossbar & padded neck-rest yoke engaging the back of the biwa neck
        const upperBar = markNamedPart(makeMesh(
            'stand_upper_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(footX * 2 + 0.04 * S, 0.034 * S, 0.032 * S, 0.007 * S, 2, 2.5)),
            matLacquer
        ));
        upperBar.position.set(0, neckWorldY, postBaseZ);

        const neckYoke = makeMesh(
            'stand_neck_yoke',
            bakeConvexEdgeHighlight(makeRoundedBox(L.neckWBot * 1.48, 0.036 * S, 0.036 * S, 0.009 * S, 2, 2.4)),
            matVelvet
        );
        neckYoke.position.set(0, neckWorldY, neckWorldZ - 0.002 * S);

        // Rear decorative vertical lattice slat for Back 3/4 polish
        const rearSlat = makeMesh(
            'stand_rear_lattice_slat',
            makeRecessedPanel(footX * 1.45, 0.075 * S, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
            matLacquer
        );
        rearSlat.position.set(0, neckWorldY * 0.52, postBaseZ);

        // Front stage footlight bar + brass gallery plaque (localized <= 10% emissive accent)
        const lampHousing = markNamedPart(makeMesh(
            'stand_stage_footlight',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.042 * S, 0.006 * S, 2, 2.5)),
            matEbony
        ));
        lampHousing.position.set(0, 0.018 * S, L.standD * 0.40);
        const lampBeam = makeMesh(
            'stand_footlight_bar',
            makeRoundedBox(footX * 2 - 0.02 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5),
            matLacquer
        );
        lampBeam.position.set(0, 0.016 * S, L.standD * 0.40);
        const lampLens = makeMesh(
            'stand_footlight_lens',
            makeRoundedBox(0.105 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        );
        lampLens.position.set(0, 0.030 * S, L.standD * 0.39);

        const plaqueFrame = makeMesh(
            'stand_gallery_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.040 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
            matBrass
        );
        mountOnBounds(plaqueFrame, lampHousing, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);
        mountSurfaceDecal('stand_plaque_text', plaqueFrame, matPlaqueDecal, [0.102 * S, 0.032 * S], {
            face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
        });

        animGroup.add(lowerBeam, velvetCradle, upperBar, neckYoke, rearSlat, lampBeam, lampHousing, lampLens);
    } else {
        // Compact velvet zabuton cushion & wooden plinth when stand is off
        const plinthBase = markNamedPart(makeMesh(
            'cushion_wood_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cushionW, 0.024 * S, L.cushionD, 0.008 * S, 2, 2.5)),
            matLacquer
        ));
        plinthBase.position.set(0, 0.012 * S, 0);

        const velvetPillow = markNamedPart(makeMesh(
            'cushion_velvet_pad',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cushionW * 0.92, L.cushionH, L.cushionD * 0.90, 0.022 * S, 3, 2.2)),
            matVelvet
        ));
        velvetPillow.position.set(0, 0.020 * S + L.cushionH * 0.5, 0);

        // Rear wooden wedge cradle supporting the tilted bowl solidly on the cushion
        const backCradle = makeMesh(
            'cushion_back_rest',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.14 * S, 0.055 * S, 0.010 * S, 2, 2.4, 0.78)),
            matLacquer
        );
        backCradle.position.set(0, 0.024 * S + 0.07 * S, -L.bodyD * 0.72);

        // Compact front brass accent button (subtle nightMode shimmer)
        const cushionGem = makeMesh(
            'cushion_front_emblem',
            makeRoundedBox(0.042 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        );
        cushionGem.position.set(0, 0.012 * S, L.cushionD * 0.5 + 0.002 * S);

        animGroup.add(plinthBase, velvetPillow, backCradle, cushionGem);
    }

    // Fan-Shaped Bachi (Plectrum) mounted on right stand cradle or cushion side
    if (hasBachiAndTassel) {
        const bachiPts = [
            [-0.014 * S, 0], [0.014 * S, 0],
            [0.018 * S, 0.075 * S], [0.076 * S, 0.165 * S],
            [0.064 * S, 0.175 * S], [0, 0.180 * S],
            [-0.064 * S, 0.175 * S], [-0.076 * S, 0.165 * S],
            [-0.018 * S, 0.075 * S]
        ];
        const bachiGroup = makeGroup('biwa_bachi_assembly');
        const bachiBlade = markNamedPart(makeMesh(
            'biwa_bachi_plectrum',
            makeBeveledExtrude(bachiPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }),
            matIvory
        ));
        const bachiBand = makeMesh(
            'biwa_bachi_grip_band',
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.015 * S, 0.004 * S, 1, 2.5)),
            matEbony
        );
        bachiBand.position.set(0, 0.042 * S, 0);
        bachiGroup.add(bachiBlade, bachiBand);

        if (hasDisplayStand) {
            const bx = -L.standW * 0.42;
            const by = L.biwaBaseY + 0.03 * S;
            const bz = 0.075 * S;
            const holderBracket = makeMesh(
                'stand_bachi_holder',
                bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.5)),
                matBrass
            );
            holderBracket.position.set(bx, by, bz);
            animGroup.add(holderBracket);
            bachiGroup.position.set(bx, by + 0.004 * S, bz);
            bachiGroup.rotation.set(-0.22, 0.35, -0.14);
        } else {
            bachiGroup.position.set(-L.cushionW * 0.34, 0.024 * S + L.cushionH * 0.72, 0.04 * S);
            bachiGroup.rotation.set(-Math.PI * 0.42, 0.25, 0.42);
        }
        animGroup.add(bachiGroup);
    }

    addSocket('front_entry', animGroup, [0, 0, (hasDisplayStand ? L.standD : L.cushionD) * 0.5 + 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('tabletop_center', animGroup, [0, hasDisplayStand ? L.biwaBaseY + 0.02 * S : 0.024 * S + L.cushionH, 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_pear_shaped_biwa', type: 'box', parentNode: animGroup, layer: 'prop' });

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