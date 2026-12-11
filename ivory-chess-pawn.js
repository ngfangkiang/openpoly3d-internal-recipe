// Asset: ivory_chess_pawn | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Staunton-inspired vinyl-chibi luxury ivory chess pawn with fluted waist, gilt filigree, weighted felt plinth, and crest decals.
export const meta = {
    id: 'ivory_chess_pawn',
    name: 'Ivory Chess Pawn',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'pawn', 'ivory', 'boardgame', 'tabletop', 'classic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'antique_ivory', options: ['antique_ivory', 'royal_alabaster', 'ebony_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        hasGiltFiligree: { type: 'boolean', group: 'structure', default: true },
        hasVelvetBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Antique Ivory Pawn', values: { finish: 'antique_ivory', accentColor: '', bodyHeight: 0.44, hasGiltFiligree: true, hasVelvetBase: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Alabaster Pawn', values: { finish: 'royal_alabaster', accentColor: '', bodyHeight: 0.36, hasGiltFiligree: false, hasVelvetBase: true, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Tournament Pawn', values: { finish: 'antique_ivory', accentColor: '', bodyHeight: 0.54, hasGiltFiligree: true, hasVelvetBase: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Enchanted Ebony Pawn', values: { finish: 'ebony_gilt', accentColor: '#FF9E2C', bodyHeight: 0.46, hasGiltFiligree: true, hasVelvetBase: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unadorned Carved Pawn', values: { finish: 'royal_alabaster', accentColor: '#2F6FD6', bodyHeight: 0.42, hasGiltFiligree: false, hasVelvetBase: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_chess_knight', 'royal_ivory_chess_king', 'mahogany_chess_board', 'brass_chess_clock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['antique_ivory', 'royal_alabaster', 'ebony_gilt'], 'antique_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.34, 0.56, 0.44);
    const hasGiltFiligree = options.hasGiltFiligree !== undefined ? Boolean(options.hasGiltFiligree) : true;
    const hasVelvetBase = options.hasVelvetBase !== undefined ? Boolean(options.hasVelvetBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, bodyHeight, hasGiltFiligree, hasVelvetBase, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        antique_ivory: { ivory: '#F5ECD7', trim: '#D8C5A0', brass: '#D4A24C', velvet: '#2E6F40', inlay: '#FF9E2C' },
        royal_alabaster: { ivory: '#F6F7FA', trim: '#CCD5E2', brass: '#C7CFD9', velvet: '#9E2A3B', inlay: '#2F6FD6' },
        ebony_gilt: { ivory: '#32363F', trim: '#4A515E', brass: '#E2B352', velvet: '#7C2334', inlay: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.antique_ivory;
    const inlayHex = resolveHex(accentColor, pal.inlay);

    const H = bodyHeight * S;
    const velvetH = hasVelvetBase ? 0.016 * S : 0;
    const plinthY0 = velvetH > 0 ? velvetH - 0.003 * S : 0;
    const plinthH = H * 0.22;
    const plinthY1 = plinthY0 + plinthH;
    const torusY0 = plinthY1 - 0.004 * S;
    const torusH = H * 0.068;
    const torusY1 = torusY0 + torusH;
    const colY0 = torusY1 - 0.006 * S;
    const colH = H * 0.39;
    const colY1 = colY0 + colH;
    const collarY0 = colY1 - 0.005 * S;
    const collarH = H * 0.076;
    const collarY1 = collarY0 + collarH;
    const neckY0 = collarY1 - 0.004 * S;
    const neckH = H * 0.056;
    const neckY1 = neckY0 + neckH;
    const rBase = H * 0.30;
    const rHead = H * 0.148;
    const headCenterY = neckY1 + rHead * 0.78;
    const headTopY = headCenterY + rHead * 1.04;

    const L = strictLayout({
        S, H, velvetH, plinthY0, plinthH, plinthY1,
        torusY0, torusH, torusY1, colY0, colH, colY1,
        collarY0, collarH, collarY1, neckY0, neckH, neckY1,
        rBase, rVelvet: rBase * 0.93, rPlinthTop: rBase * 0.74, rTorus: rBase * 0.80,
        rWaistBot: rBase * 0.64, rWaistMin: rBase * 0.35,
        rCollar: rBase * 0.61, rNeck: rBase * 0.27, rHead,
        headCenterY, headTopY, totalH: headTopY + 0.014 * S
    });

    const matIvory = makeMat('mat_pawn_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.24,
        microKind: 'horn_bone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pawn_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pawn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_pawn_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matInlay = makeMat('mat_pawn_inlay', 'emissive_core', {
        color: inlayHex, roughness: 0.16, metalness: 0.10,
        emissive: inlayHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: inlayHex, dayEmissiveIntensity: 0.14,
        nightEmissive: inlayHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pawn_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5ECD7';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.32, r * 0.20, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.26, cy - r * 0.06);
        ctx.lineTo(cx + r * 0.26, cy - r * 0.06);
        ctx.lineTo(cx + r * 0.16, cy + r * 0.06);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.44);
        ctx.lineTo(cx - r * 0.34, cy + r * 0.44);
        ctx.lineTo(cx - r * 0.16, cy + r * 0.06);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18 });

    const matHallmarkDecal = makeCanvasDecal('mat_pawn_hallmark_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#2B2219';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8D5B0';
        ctx.font = `bold ${Math.round(w * 0.22)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I', cx, cy - h * 0.09, w * 0.65);
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.fillText('STAUNTON', cx, cy + h * 0.18, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.antique_ivory;
        const glow = rHex(applied.accentColor, p.inlay);
        if (matByName.mat_pawn_ivory) matByName.mat_pawn_ivory.color.set(p.ivory);
        if (matByName.mat_pawn_trim) matByName.mat_pawn_trim.color.set(p.trim);
        if (matByName.mat_pawn_brass) matByName.mat_pawn_brass.color.set(p.brass);
        if (matByName.mat_pawn_velvet) matByName.mat_pawn_velvet.color.set(p.velvet);
        if (matByName.mat_pawn_inlay) {
            matByName.mat_pawn_inlay.color.set(glow);
            setDayEmissive(matByName.mat_pawn_inlay, glow, 0.14);
            setNightEmissive(matByName.mat_pawn_inlay, glow, 1.35);
        }
    });

    const segMain = lodSeg(22, 14);
    const segSub = lodSeg(16, 10);

    const evalColumnR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.rWaistMin + (L.rWaistBot - L.rWaistMin) * Math.pow(1 - t, 1.85) + 0.008 * S * Math.sin(t * Math.PI);
    };

    if (hasVelvetBase) {
        const velvetGeo = makeLatheProfile([
            [0, 0], [L.rVelvet, 0], [L.rVelvet * 1.01, L.velvetH * 0.55],
            [L.rVelvet * 0.96, L.velvetH], [0, L.velvetH]
        ], segMain);
        animGroup.add(markNamedPart(makeMesh('pawn_velvet_pad', velvetGeo, matVelvet)));
        velvetGeo.dispose();

        const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rVelvet * 0.88, L.velvetH * 0.18], [L.rVelvet * 1.035, L.velvetH * 0.22],
            [L.rVelvet * 1.035, L.velvetH * 0.84], [L.rVelvet * 0.88, L.velvetH * 0.88]
        ], segMain));
        animGroup.add(makeMesh('pawn_weight_ring', weightGeo, matBrass));
        weightGeo.dispose();

        const bandY0 = L.plinthY0 + L.plinthH * 0.16;
        const bandY1 = L.plinthY0 + L.plinthH * 0.34;
        const plinthBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.92, bandY0], [L.rBase * 1.03, bandY0 + 0.003 * S],
            [L.rBase * 1.03, bandY1 - 0.003 * S], [L.rBase * 0.92, bandY1]
        ], segMain));
        animGroup.add(makeMesh('pawn_plinth_trim_band', plinthBandGeo, matVelvet));
        plinthBandGeo.dispose();
    }

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthY0],
        [L.rBase * 0.96, L.plinthY0],
        [L.rBase, L.plinthY0 + L.plinthH * 0.12],
        [L.rBase * 1.01, L.plinthY0 + L.plinthH * 0.36],
        [L.rBase * 0.93, L.plinthY0 + L.plinthH * 0.56],
        [L.rBase * 0.84, L.plinthY0 + L.plinthH * 0.78],
        [L.rPlinthTop, L.plinthY1],
        [0, L.plinthY1]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('pawn_plinth_base', plinthGeo, matIvory)));
    plinthGeo.dispose();

    const torusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.torusY0],
        [L.rPlinthTop * 0.96, L.torusY0],
        [L.rTorus, L.torusY0 + L.torusH * 0.45],
        [L.rTorus * 0.95, L.torusY0 + L.torusH * 0.78],
        [L.rWaistBot * 1.04, L.torusY1],
        [0, L.torusY1]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('pawn_lower_torus', torusGeo, matTrim)));
    torusGeo.dispose();

    const colPts = [[0, L.colY0]];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        colPts.push([evalColumnR(u), L.colY0 + u * L.colH]);
    }
    colPts.push([0, L.colY1]);
    const colGeo = makeLatheProfile(colPts, segMain);
    animGroup.add(markNamedPart(makeMesh('pawn_waist_column', colGeo, matIvory)));
    colGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        const ribRadii = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.08 + (k / 6) * 0.82;
            const r = evalColumnR(u) + 0.002 * S;
            ribPts.push([c * r, L.colY0 + u * L.colH, s * r]);
            ribRadii.push((0.0055 + 0.0025 * (1 - u)) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`pawn_flute_rib_${i + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY0 + 0.002 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const runeRingGeo = makeLatheProfile([
        [L.rWaistMin * 0.90, -0.007 * S],
        [L.rWaistMin * 1.18, -0.005 * S],
        [L.rWaistMin * 1.18, 0.005 * S],
        [L.rWaistMin * 0.90, 0.007 * S]
    ], segMain);
    corePivot.add(markNamedPart(makeMesh('pawn_collar_rune_ring', runeRingGeo, matInlay)));
    runeRingGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY0],
        [L.rWaistMin * 1.06, L.collarY0],
        [L.rCollar * 0.94, L.collarY0 + L.collarH * 0.25],
        [L.rCollar, L.collarY0 + L.collarH * 0.56],
        [L.rCollar * 0.88, L.collarY0 + L.collarH * 0.86],
        [L.rNeck * 1.12, L.collarY1],
        [0, L.collarY1]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('pawn_upper_collar', collarGeo, matIvory)));
    collarGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, L.neckY0],
        [L.rNeck * 1.16, L.neckY0],
        [L.rNeck, L.neckY0 + L.neckH * 0.50],
        [L.rNeck * 1.10, L.neckY1 + 0.008 * S],
        [0, L.neckY1 + 0.008 * S]
    ], segSub);
    animGroup.add(markNamedPart(makeMesh('pawn_neck_spool', neckGeo, matTrim)));
    neckGeo.dispose();

    const headPts = [];
    const headSteps = 12;
    for (let i = 0; i <= headSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / headSteps) * Math.PI;
        const r = Math.max(0, Math.cos(phi) * L.rHead);
        const y = L.headCenterY + Math.sin(phi) * L.rHead * 1.04;
        headPts.push([i === 0 || i === headSteps ? 0 : r, y]);
    }
    const headGeo = makeLatheProfile(headPts, segMain);
    animGroup.add(markNamedPart(makeMesh('pawn_head_finial', headGeo, matIvory)));
    headGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headTopY - 0.006 * S],
        [L.rHead * 0.34, L.headTopY - 0.005 * S],
        [L.rHead * 0.28, L.headTopY + 0.006 * S],
        [L.rHead * 0.14, L.headTopY + 0.012 * S],
        [0, L.headTopY + 0.013 * S]
    ], segSub));
    animGroup.add(markNamedPart(makeMesh('pawn_crown_cap', crownCapGeo, matTrim)));
    crownCapGeo.dispose();

    const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.074 * S, 0.022 * S, 0.007 * S, 2, 2.4));
    const escMesh = markNamedPart(makeMesh('pawn_crest_escutcheon', escGeo, matTrim));
    escMesh.position.set(0, L.plinthY1 + L.torusH * 0.35, L.rPlinthTop * 0.90);
    escMesh.rotation.x = -0.14;
    animGroup.add(escMesh);
    escGeo.dispose();
    mountSurfaceDecal('pawn_crest_decal', escMesh, matCrestDecal, [0.050 * S, 0.050 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const hallmarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.046 * S, 0.018 * S, 0.005 * S, 2, 2.3));
    const hallmarkMesh = markNamedPart(makeMesh('pawn_back_hallmark_plate', hallmarkGeo, matTrim));
    hallmarkMesh.position.set(0, L.plinthY0 + L.plinthH * 0.56, -(L.rBase * 0.87));
    hallmarkMesh.rotation.x = 0.20;
    animGroup.add(hallmarkMesh);
    hallmarkGeo.dispose();
    mountSurfaceDecal('pawn_back_hallmark_decal', hallmarkMesh, matHallmarkDecal, [0.036 * S, 0.036 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (hasGiltFiligree) {
        const baseRingY = L.plinthY0 + L.plinthH * 0.72;
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.78, baseRingY - 0.007 * S],
            [L.rBase * 0.91, baseRingY - 0.004 * S],
            [L.rBase * 0.91, baseRingY + 0.005 * S],
            [L.rBase * 0.78, baseRingY + 0.008 * S]
        ], segMain));
        animGroup.add(markNamedPart(makeMesh('pawn_gilt_base_ring', baseRingGeo, matBrass)));
        baseRingGeo.dispose();

        const collarRimY = L.collarY0 + L.collarH * 0.54;
        const collarRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCollar * 0.90, collarRimY - 0.007 * S],
            [L.rCollar * 1.07, collarRimY - 0.004 * S],
            [L.rCollar * 1.07, collarRimY + 0.004 * S],
            [L.rCollar * 0.90, collarRimY + 0.007 * S]
        ], segMain));
        animGroup.add(markNamedPart(makeMesh('pawn_gilt_collar_rim', collarRimGeo, matBrass)));
        collarRimGeo.dispose();

        const crownBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHead * 0.24, L.headTopY - 0.004 * S],
            [L.rHead * 0.40, L.headTopY - 0.002 * S],
            [L.rHead * 0.36, L.headTopY + 0.006 * S],
            [L.rHead * 0.24, L.headTopY + 0.005 * S]
        ], segSub));
        animGroup.add(makeMesh('pawn_gilt_crown_bezel', crownBezelGeo, matBrass));
        crownBezelGeo.dispose();

        const rStud = 0.0075 * S;
        const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const stud = makeMesh(`pawn_collar_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.cos(a) * L.rCollar * 1.04, collarRimY, Math.sin(a) * L.rCollar * 1.04);
            animGroup.add(stud);
        }
        studGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.026 * S, 0.005 * S, 2, 2.3));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const clasp = makeMesh(`pawn_waist_clasp_${side}`, claspGeo, matBrass);
            clasp.position.set(sgn * (evalColumnR(0.32) + 0.002 * S), L.colY0 + L.colH * 0.32, 0);
            clasp.rotation.z = sgn * 0.16;
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
        const gemMesh = makeMesh('pawn_crest_crown_stud', gemGeo, matBrass);
        gemMesh.position.set(0, L.plinthY1 + L.torusH * 0.35 + 0.036 * S, L.rPlinthTop * 0.90 + 0.006 * S);
        animGroup.add(gemMesh);
        gemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pawn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}