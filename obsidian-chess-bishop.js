// Asset: obsidian_chess_bishop | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted Staunton-inspired obsidian chess bishop with diagonal miter cleft, fluted stem, gilded filigree, and heraldic plinth.
export const meta = {
    id: 'obsidian_chess_bishop',
    name: 'Obsidian Chess Bishop',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'bishop', 'obsidian', 'boardgame', 'tabletop', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'gilded_obsidian', options: ['gilded_obsidian', 'volcanic_ember', 'silver_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.02 },
        hasFiligreeCrown: { type: 'boolean', group: 'structure', default: true },
        hasRunicPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Obsidian Bishop',
            values: { edition: 'gilded_obsidian', accentColor: '', bodyHeight: 0.48, hasFiligreeCrown: true, hasRunicPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Basalt Piece',
            values: { edition: 'silver_basalt', accentColor: '', bodyHeight: 0.36, hasFiligreeCrown: false, hasRunicPlinth: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grandmaster Tournament Bishop',
            values: { edition: 'gilded_obsidian', accentColor: '', bodyHeight: 0.60, hasFiligreeCrown: true, hasRunicPlinth: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Volcanic Ember Night',
            values: { edition: 'volcanic_ember', accentColor: '#FF9E2C', bodyHeight: 0.50, hasFiligreeCrown: true, hasRunicPlinth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Monolith Crimson Relic',
            values: { edition: 'volcanic_ember', accentColor: '#FF3B6B', bodyHeight: 0.44, hasFiligreeCrown: false, hasRunicPlinth: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['obsidian_chess_king', 'obsidian_chess_knight', 'obsidian_chess_rook', 'inlaid_marble_chessboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['gilded_obsidian', 'volcanic_ember', 'silver_basalt'], 'gilded_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.36, 0.60, 0.48);
    const hasFiligreeCrown = options.hasFiligreeCrown !== undefined ? Boolean(options.hasFiligreeCrown) : true;
    const hasRunicPlinth = options.hasRunicPlinth !== undefined ? Boolean(options.hasRunicPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.22, 1.0);

    setAppliedOptions({ edition, accentColor, bodyHeight, hasFiligreeCrown, hasRunicPlinth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: edition === 'gilded_obsidian' ? 'epic' : (edition === 'volcanic_ember' ? 'legendary' : 'rare')
    });

    const PALETTES = {
        gilded_obsidian: { obsidian: '#1E232C', basalt: '#323A46', trim: '#D4A24C', felt: '#7C2334', core: '#00E5FF' },
        volcanic_ember: { obsidian: '#1B1D24', basalt: '#2E2B33', trim: '#C47E3E', felt: '#5E1E26', core: '#FF9E2C' },
        silver_basalt: { obsidian: '#252B36', basalt: '#3E4654', trim: '#B8C4D0', felt: '#264773', core: '#64D2FF' }
    };
    const pal = PALETTES[edition] || PALETTES.gilded_obsidian;
    const coreHex = resolveHex(accentColor, pal.core);

    const H = bodyHeight * S;
    const plinthH = hasRunicPlinth ? 0.032 * S : 0;
    const feltH = 0.012 * S;
    const footStartY = hasRunicPlinth ? plinthH : feltH;
    const baseH = H * 0.21;
    const stemH = H * 0.37;
    const collarH = H * 0.07;
    const miterH = H * 0.27;
    const rFoot = Math.min(0.112 * S, H * 0.255);

    const L = strictLayout({
        S,
        H,
        plinthH,
        feltH,
        footStartY,
        baseH,
        baseTopY: footStartY + baseH,
        stemH,
        stemTopY: footStartY + baseH + stemH,
        collarH,
        collarTopY: footStartY + baseH + stemH + collarH,
        miterH,
        miterTopY: footStartY + baseH + stemH + collarH + miterH,
        finialY: footStartY + baseH + stemH + collarH + miterH + 0.030 * S,
        rPlinth: rFoot + 0.018 * S,
        rFoot,
        rBaseTop: rFoot * 0.56,
        rStemBot: rFoot * 0.46,
        rStemWaist: rFoot * 0.30,
        rStemTop: rFoot * 0.34,
        rCollar: rFoot * 0.58,
        rMiter: rFoot * 0.52,
        rFinial: rFoot * 0.20,
        rMedallion: 0.022 * S
    });

    const matObsidian = makeMat('mat_bishop_obsidian', 'primary_surface', {
        color: pal.obsidian,
        roughness: 0.16,
        metalness: 0.14,
        hdrClearcoat: 0.72,
        hdrClearcoatRoughness: 0.14,
        surfaceFinish: 'glossy',
        microKind: 'stone',
        normalScale: 0.22,
        aoMode: 'cool',
        weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_bishop_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        normalScale: 0.52,
        aoMode: 'cool'
    });
    const matTrim = makeMat('mat_bishop_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        normalScale: 0.24
    });
    const matFelt = makeMat('mat_bishop_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth_fold',
        normalScale: 0.45,
        aoMode: 'warm'
    });
    const matCore = makeMat('mat_bishop_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bishop_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
        grad.addColorStop(0, '#2B3240');
        grad.addColorStop(1, '#141820');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.44, cy - r * 0.44);
        ctx.lineTo(cx + r * 0.44, cy + r * 0.44);
        ctx.moveTo(cx + r * 0.44, cy - r * 0.44);
        ctx.lineTo(cx - r * 0.44, cy + r * 0.44);
        ctx.stroke();

        ctx.fillStyle = '#F7DF9C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.24, cy + r * 0.10);
        ctx.lineTo(cx, cy + r * 0.44);
        ctx.lineTo(cx - r * 0.24, cy + r * 0.10);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#141820';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.04, cy - r * 0.26);
        ctx.lineTo(cx + r * 0.24, cy - r * 0.02);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.gilded_obsidian;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_bishop_obsidian) matByName.mat_bishop_obsidian.color.set(p.obsidian);
        if (matByName.mat_bishop_basalt) matByName.mat_bishop_basalt.color.set(p.basalt);
        if (matByName.mat_bishop_trim) matByName.mat_bishop_trim.color.set(p.trim);
        if (matByName.mat_bishop_felt) matByName.mat_bishop_felt.color.set(p.felt);
        if (matByName.mat_bishop_core) {
            matByName.mat_bishop_core.color.set(g);
            setDayEmissive(matByName.mat_bishop_core, g, 0.28);
            setNightEmissive(matByName.mat_bishop_core, g, 1.45);
        }
    });

    const evalStemR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const concave = Math.sin(t * Math.PI);
        const lin = L.rStemBot * (1 - t) + L.rStemTop * t;
        return lin - (lin - L.rStemWaist) * 0.72 * concave;
    };

    const evalMiterR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t < 0.34) {
            const k = t / 0.34;
            return L.rMiter * (0.62 + 0.38 * Math.sin(k * Math.PI * 0.5));
        }
        const k = (t - 0.34) / 0.66;
        return L.rMiter * Math.pow(Math.max(0.02, Math.cos(k * Math.PI * 0.48)), 0.82);
    };

    const baseGroup = [];

    if (hasRunicPlinth) {
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
        }
        const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.005 * S, { axis: 'y', bevelSegments: 2 }));
        const plinthMesh = markNamedPart(makeMesh('bishop_runic_plinth', plinthGeo, matBasalt));
        plinthMesh.position.y = L.plinthH * 0.5;
        animGroup.add(plinthMesh);
        baseGroup.push(plinthMesh);
        plinthGeo.dispose();

        const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rFoot * 0.92, L.plinthH - 0.004 * S],
            [L.rFoot + 0.008 * S, L.plinthH - 0.002 * S],
            [L.rFoot + 0.008 * S, L.plinthH + 0.008 * S],
            [L.rFoot * 0.92, L.plinthH + 0.008 * S]
        ], 18));
        animGroup.add(makeMesh('bishop_plinth_rim', plinthTrimGeo, matTrim));
        plinthTrimGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.plinthH * 0.78, 0.014 * S, 0.003 * S, 2, 2.2));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const clasp = makeMesh(`bishop_plinth_clasp_${i + 1}`, claspGeo, matTrim);
            clasp.position.set(Math.cos(ang) * (L.rPlinth - 0.003 * S), L.plinthH * 0.52, Math.sin(ang) * (L.rPlinth - 0.003 * S));
            clasp.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const medPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
        }
        const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }));
        const medMesh = markNamedPart(makeMesh('bishop_crest_medallion', medGeo, matTrim));
        medMesh.position.set(0, L.footStartY + L.baseH * 0.34, L.rFoot * 0.88);
        medMesh.rotation.x = -0.22;
        animGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('bishop_crest_decal', medMesh, matCrestDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });
    } else {
        const feltGeo = makeLatheProfile([
            [0, 0],
            [L.rFoot * 0.94, 0],
            [L.rFoot * 0.94, L.feltH],
            [0, L.feltH]
        ], 18);
        const feltMesh = markNamedPart(makeMesh('bishop_felt_pad', feltGeo, matFelt));
        animGroup.add(feltMesh);
        baseGroup.push(feltMesh);
        feltGeo.dispose();
    }

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footStartY - 0.003 * S],
        [L.rFoot, L.footStartY - 0.003 * S],
        [L.rFoot * 1.02, L.footStartY + L.baseH * 0.16],
        [L.rFoot * 0.92, L.footStartY + L.baseH * 0.34],
        [L.rFoot * 0.72, L.footStartY + L.baseH * 0.68],
        [L.rBaseTop, L.baseTopY],
        [0, L.baseTopY]
    ], 20));
    const footMesh = markNamedPart(makeMesh('bishop_base_foot', footGeo, matObsidian));
    animGroup.add(footMesh);
    baseGroup.push(footMesh);
    footGeo.dispose();

    const baseBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.68, L.footStartY + L.baseH * 0.44],
        [L.rFoot * 0.86, L.footStartY + L.baseH * 0.48],
        [L.rFoot * 0.82, L.footStartY + L.baseH * 0.62],
        [L.rFoot * 0.64, L.footStartY + L.baseH * 0.66]
    ], 20));
    animGroup.add(makeMesh('bishop_base_basalt_band', baseBandGeo, matBasalt));
    baseBandGeo.dispose();

    const waistRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBaseTop * 0.80, L.baseTopY - 0.008 * S],
        [L.rBaseTop * 1.12, L.baseTopY - 0.002 * S],
        [L.rBaseTop * 1.10, L.baseTopY + 0.014 * S],
        [L.rStemBot * 0.90, L.baseTopY + 0.018 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('bishop_waist_collar', waistRingGeo, matTrim)));
    waistRingGeo.dispose();

    const stemProfile = [[0, L.baseTopY - 0.008 * S]];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        stemProfile.push([evalStemR(u), L.baseTopY + u * L.stemH]);
    }
    stemProfile.push([0, L.stemTopY + 0.008 * S]);
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile(stemProfile, 20));
    const stemMesh = markNamedPart(makeMesh('bishop_stem_body', stemGeo, matObsidian));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.05 + (k / 6) * 0.90;
            const r = evalStemR(u) + 0.0045 * S;
            pts.push([c * r, L.baseTopY + u * L.stemH, s * r]);
            rads.push((0.0075 - 0.002 * Math.sin(u * Math.PI)) * S);
        }
        const fluteGeo = makeTaperedTube(pts, rads, 10, 6, { profile: 'd_trim', normalHint: [c, 0, s] });
        animGroup.add(makeMesh(`bishop_stem_flute_${i + 1}`, fluteGeo, i % 2 === 0 ? matBasalt : matObsidian));
        fluteGeo.dispose();
    }

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemTopY - 0.008 * S],
        [L.rStemTop * 1.05, L.stemTopY - 0.006 * S],
        [L.rCollar, L.stemTopY + L.collarH * 0.45],
        [L.rCollar * 0.94, L.stemTopY + L.collarH * 0.78],
        [L.rMiter * 0.68, L.collarTopY + 0.006 * S],
        [0, L.collarTopY + 0.006 * S]
    ], 20));
    const neckCollarMesh = markNamedPart(makeMesh('bishop_neck_collar', neckCollarGeo, matObsidian));
    animGroup.add(neckCollarMesh);
    neckCollarGeo.dispose();

    const neckTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.78, L.stemTopY + L.collarH * 0.62],
        [L.rCollar * 1.04, L.stemTopY + L.collarH * 0.66],
        [L.rCollar * 0.98, L.stemTopY + L.collarH * 0.92],
        [L.rMiter * 0.64, L.collarTopY + 0.002 * S]
    ], 18));
    animGroup.add(makeMesh('bishop_neck_ring_trim', neckTrimGeo, matTrim));
    neckTrimGeo.dispose();

    const miterProfile = [[0, L.collarTopY - 0.008 * S]];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        miterProfile.push([evalMiterR(u), L.collarTopY + u * L.miterH]);
    }
    miterProfile.push([0, L.miterTopY + 0.004 * S]);
    const miterGeo = bakeConvexEdgeHighlight(makeLatheProfile(miterProfile, 22));
    const miterMesh = markNamedPart(makeMesh('bishop_miter_dome', miterGeo, matObsidian));
    animGroup.add(miterMesh);
    miterGeo.dispose();

    const cleftY = L.collarTopY + L.miterH * 0.56;
    const cleftZ = L.rMiter * 0.46;
    const cleftX = L.rMiter * 0.24;

    const cleftBackingGeo = makeRoundedBox(L.rMiter * 0.88, 0.018 * S, L.rMiter * 0.96, 0.004 * S, 2, 2.2);
    const cleftBacking = markNamedPart(makeMesh('bishop_miter_cleft_recess', cleftBackingGeo, matBasalt));
    cleftBacking.position.set(cleftX, cleftY, cleftZ);
    cleftBacking.rotation.set(0.32, 0.42, -0.62);
    animGroup.add(cleftBacking);
    cleftBackingGeo.dispose();

    const cleftEmberGeo = makeRoundedBox(L.rMiter * 0.76, 0.008 * S, L.rMiter * 0.86, 0.002 * S, 1, 2.2);
    const cleftEmber = markNamedPart(makeMesh('bishop_miter_cleft_ember', cleftEmberGeo, matCore, false));
    cleftEmber.position.set(cleftX + 0.004 * S, cleftY + 0.001 * S, cleftZ + 0.008 * S);
    cleftEmber.rotation.set(0.32, 0.42, -0.62);
    animGroup.add(cleftEmber);
    cleftEmberGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMiter * 0.92, 0.007 * S, L.rMiter * 0.94, 0.0025 * S, 2, 2.3));
    for (const [tag, dy] of [['upper', 0.012 * S], ['lower', -0.012 * S]]) {
        const lip = makeMesh(`bishop_miter_cleft_trim_${tag}`, lipGeo, matTrim);
        lip.position.set(cleftX, cleftY + dy, cleftZ + 0.005 * S);
        lip.rotation.set(0.32, 0.42, -0.62);
        animGroup.add(lip);
    }
    lipGeo.dispose();

    const crownSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.miterTopY - 0.006 * S],
        [L.rFinial * 1.25, L.miterTopY - 0.004 * S],
        [L.rFinial * 1.38, L.miterTopY + 0.009 * S],
        [L.rFinial * 0.82, L.miterTopY + 0.016 * S],
        [0, L.miterTopY + 0.014 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('bishop_crown_seat', crownSeatGeo, matTrim)));
    crownSeatGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.finialY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rFinial, 1)));
    const finialMesh = markNamedPart(makeMesh('bishop_finial_orb', finialGeo, matCore));
    corePivot.add(finialMesh);
    finialGeo.dispose();

    const finialCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFinial * 0.72, -L.rFinial * 0.72],
        [L.rFinial * 1.06, -L.rFinial * 0.44],
        [L.rFinial * 0.96, -L.rFinial * 0.16],
        [L.rFinial * 0.68, -L.rFinial * 0.24]
    ], 12));
    corePivot.add(makeMesh('bishop_finial_bezel', finialCrownGeo, matTrim));
    finialCrownGeo.dispose();

    if (hasFiligreeCrown) {
        const ribAngles = [Math.PI * 0.72, Math.PI * 1.22, Math.PI * 1.72];
        for (let i = 0; i < ribAngles.length; i++) {
            const ang = ribAngles[i];
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 7; k++) {
                const u = 0.04 + (k / 7) * 0.92;
                const r = evalMiterR(u) + 0.005 * S;
                ribPts.push([c * r, L.collarTopY + u * L.miterH, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, 10, 6, { profile: 'strap', normalHint: [c, 0, s] });
            animGroup.add(makeMesh(`bishop_miter_filigree_${i + 1}`, ribGeo, matTrim));
            ribGeo.dispose();
        }

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const stud = makeMesh(`bishop_collar_stud_${i + 1}`, studGeo, matTrim);
            stud.position.set(Math.cos(a) * (L.rCollar + 0.002 * S), L.stemTopY + L.collarH * 0.50, Math.sin(a) * (L.rCollar + 0.002 * S));
            stud.rotation.y = a + Math.PI * 0.25;
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.H * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(baseGroup, { name: 'col_bishop_base', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider([stemMesh, neckCollarMesh, miterMesh, finialMesh], { name: 'col_bishop_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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