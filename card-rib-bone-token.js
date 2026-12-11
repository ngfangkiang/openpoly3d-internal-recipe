// Asset: card_rib_bone_token | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted tabletop card-game rib bone token with recessed slate card frame, curved ribcage relief, and glowing marrow core.
export const meta = {
    id: 'card_rib_bone_token',
    name: 'Card Rib Bone Token',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_token', 'card_resource'],
    sceneTags: ['boardgame', 'card', 'token', 'bone', 'rib', 'tabletop', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribPairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCornerClasps: { type: 'boolean', group: 'structure', default: true },
        tokenThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Relic Bone Token',
            values: { rarity: 'epic', accentColor: '', ribPairs: 3, hasCornerClasps: true, tokenThickness: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Starter Bone Chip',
            values: { rarity: 'common', accentColor: '', ribPairs: 2, hasCornerClasps: false, tokenThickness: 0.75, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Sovereign Rib Slab',
            values: { rarity: 'legendary', accentColor: '', ribPairs: 4, hasCornerClasps: true, tokenThickness: 1.35, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Spectral Marrow Glow',
            values: { rarity: 'epic', accentColor: '#00E5FF', ribPairs: 3, hasCornerClasps: true, tokenThickness: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Carved Bone Tally',
            values: { rarity: 'rare', accentColor: '#FF9E2C', ribPairs: 4, hasCornerClasps: false, tokenThickness: 0.85, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['carved_skull_die', 'velvet_card_tray', 'obsidian_mana_coin', 'gilded_turn_hourglass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribPairs = clampInt(options.ribPairs, 2, 4, 3);
    const hasCornerClasps = options.hasCornerClasps !== undefined ? Boolean(options.hasCornerClasps) : true;
    const tokenThickness = clamp(options.tokenThickness, 0.75, 1.35, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, ribPairs, hasCornerClasps, tokenThickness, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { slate: '#4B525E', inlay: '#68594B', bone: '#EFE5D0', trim: '#8E99A8', cord: '#6B482E', glow: '#FF9E2C' },
        rare: { slate: '#364458', inlay: '#24344D', bone: '#F3EAD8', trim: '#B8C4D0', cord: '#5A3A22', glow: '#00E5FF' },
        epic: { slate: '#3A3447', inlay: '#2B2038', bone: '#F5EBD6', trim: '#D4A24C', cord: '#5C3824', glow: '#B26BFF' },
        legendary: { slate: '#3B282E', inlay: '#2A181F', bone: '#FFF6E5', trim: '#E6B84C', cord: '#6E2B32', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cardW = 0.275 * S;
    const cardH = 0.375 * S;
    const cardD = 0.044 * S * tokenThickness;
    const plinthH = 0.036 * S;
    const collarH = 0.022 * S;
    const cardBotY = plinthH + collarH - 0.012 * S;
    const cardCenterY = cardBotY + cardH * 0.5;
    const bezelD = 0.020 * S;
    const frameBorder = 0.024 * S;
    const frontRecessZ = cardD * 0.5 + 0.007 * S;
    const backRecessZ = -(cardD * 0.5 + 0.007 * S);
    const innerW = cardW - frameBorder * 2 - 0.018 * S;
    const innerH = cardH - frameBorder * 2 - 0.018 * S;

    const L = strictLayout({
        S,
        ribPairs,
        cardW,
        cardH,
        cardD,
        plinthW: cardW * 0.86,
        plinthH,
        plinthD: Math.max(0.115 * S, cardD * 2.15),
        collarW: cardW * 0.74,
        collarH,
        collarD: cardD + 0.028 * S,
        cardBotY,
        cardCenterY,
        bezelD,
        frameBorder,
        frontRecessZ,
        backRecessZ,
        innerW,
        innerH,
        spineBotY: cardCenterY - cardH * 0.14,
        spineTopY: cardCenterY + cardH * 0.30,
        rSpine: 0.015 * S,
        rRib: 0.0125 * S,
        rGem: 0.022 * S,
        rRivet: 0.0065 * S,
        coreY: cardCenterY + cardH * 0.08,
        coreZ: frontRecessZ + 0.036 * S,
        plaqueW: innerW * 0.78,
        plaqueH: 0.056 * S,
        plaqueY: cardCenterY - cardH * 0.30
    });

    const matSlate = makeMat('mat_card_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matInlay = makeMat('mat_card_inlay', 'cloth_accent', {
        color: pal.inlay, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBone = makeMat('mat_rib_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.46, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matCord = makeMat('mat_bone_binding', 'secondary_trim', {
        color: pal.cord, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_soul_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFrontPlaqueDecal = makeCanvasDecal('decal_front_banner_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#231D29';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F5EBD6';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`RIB  x${ribPairs}`, w * 0.5, h * 0.52, w - 56);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.08 });

    const matBackEmblemDecal = makeCanvasDecal('decal_back_emblem_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 3;
        ctx.strokeRect(34, 34, w - 68, h - 68);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 110);
        ctx.lineTo(cx + 82, cy);
        ctx.lineTo(cx, cy + 110);
        ctx.lineTo(cx - 82, cy);
        ctx.closePath();
        ctx.fillStyle = 'rgba(212, 162, 76, 0.16)';
        ctx.fill();
        ctx.strokeStyle = '#F5EBD6';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - 66);
        ctx.lineTo(cx, cy + 66);
        ctx.strokeStyle = '#F5EBD6';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (const dy of [-34, 0, 34]) {
            ctx.beginPath();
            ctx.arc(cx, cy + dy, 46, -0.18 * Math.PI, 0.18 * Math.PI);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy + dy, 46, 0.82 * Math.PI, 1.18 * Math.PI);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BONE TOKEN', cx, h - 54, w - 84);
    }, { width: 256, height: 384, roughness: 0.54, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_slate) matByName.mat_card_slate.color.set(p.slate);
        if (matByName.mat_card_inlay) matByName.mat_card_inlay.color.set(p.inlay);
        if (matByName.mat_rib_bone) matByName.mat_rib_bone.color.set(p.bone);
        if (matByName.mat_bone_binding) matByName.mat_bone_binding.color.set(p.cord);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
        if (matByName.mat_soul_core) {
            matByName.mat_soul_core.color.set(g);
            setDayEmissive(matByName.mat_soul_core, g, 0.32);
            setNightEmissive(matByName.mat_soul_core, g, 1.45);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, 2.3, 0.90));
    const plinthMesh = makeMesh('token_plinth_base', plinthGeo, matSlate);
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(markNamedPart(plinthMesh));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.007 * S, 2, 2.25));
    const collarMesh = makeMesh('token_plinth_collar', collarGeo, matTrim);
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.006 * S, 0);
    animGroup.add(markNamedPart(collarMesh));
    collarGeo.dispose();

    const cardBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.016 * S, 2, 2.35));
    const cardBodyMesh = makeMesh('token_card_body', cardBodyGeo, matSlate);
    cardBodyMesh.position.set(0, L.cardCenterY, 0);
    animGroup.add(markNamedPart(cardBodyMesh));
    cardBodyGeo.dispose();

    const frontBezelGeo = makeRecessedPanel(
        L.cardW - 0.016 * S,
        L.cardH - 0.016 * S,
        L.bezelD,
        L.frameBorder,
        0.010 * S,
        0.004 * S,
        { upAxis: '+z' }
    );
    const frontBezelMesh = makeMesh('token_front_bezel', frontBezelGeo, matSlate);
    frontBezelMesh.position.set(0, L.cardCenterY, L.cardD * 0.5 + 0.006 * S);
    animGroup.add(markNamedPart(frontBezelMesh));
    frontBezelGeo.dispose();

    const backBezelGeo = makeRecessedPanel(
        L.cardW - 0.016 * S,
        L.cardH - 0.016 * S,
        L.bezelD,
        L.frameBorder,
        0.010 * S,
        0.004 * S,
        { upAxis: '-z' }
    );
    const backBezelMesh = makeMesh('token_back_bezel', backBezelGeo, matSlate);
    backBezelMesh.position.set(0, L.cardCenterY, -(L.cardD * 0.5 + 0.006 * S));
    animGroup.add(markNamedPart(backBezelMesh));
    backBezelGeo.dispose();

    const frontInlayGeo = makeRoundedBox(L.innerW, L.innerH, 0.008 * S, 0.003 * S, 1, 2.2);
    const frontInlayMesh = makeMesh('token_front_inlay', frontInlayGeo, matInlay);
    frontInlayMesh.position.set(0, L.cardCenterY, L.frontRecessZ + 0.003 * S);
    animGroup.add(frontInlayMesh);
    frontInlayGeo.dispose();

    const backInlayGeo = makeRoundedBox(L.innerW, L.innerH, 0.008 * S, 0.003 * S, 1, 2.2);
    const backInlayMesh = makeMesh('token_back_inlay', backInlayGeo, matInlay);
    backInlayMesh.position.set(0, L.cardCenterY, L.backRecessZ - 0.003 * S);
    animGroup.add(backInlayMesh);
    backInlayGeo.dispose();

    mountSurfaceDecal('decal_back_emblem', backInlayMesh, matBackEmblemDecal, [L.innerW * 0.86, L.innerH * 0.86], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.cardH * 0.72, L.cardD * 0.62, 0.004 * S, 1, 2.2));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const rail = makeMesh(`token_side_trim_${tag}`, sideRailGeo, matTrim);
        rail.position.set(sgn * (L.cardW * 0.5 + 0.002 * S), L.cardCenterY, 0);
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const spinePts = [
        [0, L.spineBotY, L.frontRecessZ + 0.006 * S],
        [0, (L.spineBotY + L.spineTopY) * 0.5, L.frontRecessZ + 0.018 * S],
        [0, L.spineTopY, L.frontRecessZ + 0.010 * S]
    ];
    const spineGeo = makeTaperedTube(spinePts, [L.rSpine * 0.85, L.rSpine * 1.12, L.rSpine * 0.90], 14, 10, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('token_spine_column', spineGeo, matBone)));
    spineGeo.dispose();

    const ribSpanY = (L.spineTopY - L.spineBotY) * 0.76;
    const ribStartY = L.spineBotY + (L.spineTopY - L.spineBotY) * 0.14;
    const vertGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpine * 2.5, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.3));
    const knuckleGeo = new THREE.SphereGeometry(L.rRib * 1.12, 8, 6);

    for (let i = 0; i < L.ribPairs; i++) {
        const t = L.ribPairs === 1 ? 0.5 : i / (L.ribPairs - 1);
        const yBase = ribStartY + t * ribSpanY;
        const archW = L.innerW * (0.31 + 0.12 * Math.sin(t * Math.PI));
        const zLift = (0.026 + 0.012 * Math.sin(t * Math.PI)) * S;
        const tiltJitter = (rand() - 0.5) * 0.05;

        const vert = makeMesh(`token_vertebra_${i + 1}`, vertGeo, matBone);
        vert.position.set(0, yBase, L.frontRecessZ + 0.016 * S);
        vert.rotation.z = tiltJitter;
        animGroup.add(vert);

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const pts = [
                [sgn * 0.008 * S, yBase, L.frontRecessZ + 0.014 * S],
                [sgn * archW * 0.52, yBase + 0.012 * S, L.frontRecessZ + zLift * 0.92],
                [sgn * archW * 0.92, yBase - 0.004 * S, L.frontRecessZ + zLift * 0.76],
                [sgn * archW * 0.72, yBase - 0.022 * S, L.frontRecessZ + zLift * 0.42]
            ];
            const ribGeo = makeTaperedTube(
                pts,
                [L.rRib * 1.08, L.rRib * 0.95, L.rRib * 0.82, L.rRib * 0.62],
                14,
                8,
                { profile: 'round', capEnds: true }
            );
            const ribMesh = makeMesh(`token_rib_${tag}_${i + 1}`, ribGeo, matBone);
            animGroup.add(i === 0 ? markNamedPart(ribMesh) : ribMesh);
            ribGeo.dispose();

            const tipPt = pts[pts.length - 1];
            const tipCap = makeMesh(`token_rib_tip_${tag}_${i + 1}`, knuckleGeo, matBone);
            tipCap.position.set(tipPt[0], tipPt[1], tipPt[2]);
            animGroup.add(tipCap);
        }
    }
    vertGeo.dispose();
    knuckleGeo.dispose();

    const cordGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpine * 2.9, 0.011 * S, 0.026 * S, 0.004 * S, 1, 2.2));
    for (let c = 0; c < 2; c++) {
        const cy = c === 0 ? L.spineBotY + 0.010 * S : L.spineTopY - 0.010 * S;
        const cord = makeMesh(`token_spine_binding_${c + 1}`, cordGeo, matCord);
        cord.position.set(0, cy, L.frontRecessZ + 0.014 * S);
        cord.rotation.z = c === 0 ? 0.06 : -0.06;
        animGroup.add(cord);
    }
    cordGeo.dispose();

    const bezelSocketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGem * 1.38, 0], [L.rGem * 1.48, 0.010 * S],
        [L.rGem * 1.12, 0.016 * S], [L.rGem * 0.82, 0.006 * S], [0, 0.006 * S]
    ], 12));
    const socketMesh = makeMesh('token_sternum_socket', bezelSocketGeo, matTrim);
    socketMesh.rotation.x = Math.PI * 0.5;
    socketMesh.position.set(0, L.coreY, L.frontRecessZ + 0.018 * S);
    animGroup.add(markNamedPart(socketMesh));
    bezelSocketGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-360, 360], z: [-180, 180] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(0.85, 1.18, 0.65);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    corePivot.add(markNamedPart(makeMesh('token_soul_gem', gemGeo, matCore, false)));
    gemGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.012 * S, 0.004 * S, 1, 2.3));
    const plaqueMesh = makeMesh('token_value_plaque', plaqueGeo, matTrim);
    plaqueMesh.position.set(0, L.plaqueY, L.frontRecessZ + 0.011 * S);
    animGroup.add(markNamedPart(plaqueMesh));
    plaqueGeo.dispose();

    mountSurfaceDecal('decal_front_value', plaqueMesh, matFrontPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, sx, sy] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const br = makeMesh(`token_back_rivet_${idx}`, rivetGeo, matTrim);
        br.position.set(sx * (L.cardW * 0.5 - 0.022 * S), L.cardCenterY + sy * (L.cardH * 0.5 - 0.022 * S), -(L.cardD * 0.5 + 0.015 * S));
        animGroup.add(br);
    }

    if (hasCornerClasps) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.cardD + 0.028 * S, 0.007 * S, 1, 2.3));
        for (const [idx, sx, sy] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const clasp = makeMesh(`token_corner_clasp_${idx}`, claspGeo, matTrim);
            clasp.position.set(sx * (L.cardW * 0.5 - 0.012 * S), L.cardCenterY + sy * (L.cardH * 0.5 - 0.012 * S), 0);
            animGroup.add(idx === 1 ? markNamedPart(clasp) : clasp);

            const fr = makeMesh(`token_clasp_rivet_${idx}`, rivetGeo, matBone);
            fr.position.set(sx * (L.cardW * 0.5 - 0.014 * S), L.cardCenterY + sy * (L.cardH * 0.5 - 0.014 * S), L.cardD * 0.5 + 0.014 * S);
            animGroup.add(fr);
        }
        claspGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.042 * S, 0.014 * S], [0.024 * S, 0.030 * S], [0.010 * S, 0.038 * S], [0, 0.040 * S]
        ], 12));
        const crownMesh = makeMesh('token_top_crest', crownGeo, matTrim);
        crownMesh.position.set(0, L.cardCenterY + L.cardH * 0.5 - 0.008 * S, 0);
        animGroup.add(markNamedPart(crownMesh));
        crownGeo.dispose();
    }
    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_token_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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