// Asset: card_game_token | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted double-sided tabletop TCG token with raised metallic bezel, faceted mana gem core,
// optional walnut & brass display stand, and staggered companion counter chips.

export const meta = {
    id: 'card_game_token',
    name: 'Card Game Token',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece', 'tabletop_token'],
    sceneTags: ['token', 'card_game', 'tcg', 'coin', 'boardgame', 'tabletop', 'collectible', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        thickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasSideChips: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Collector Token',
            values: { rarity: 'epic', accentColor: '', thickness: 1.0, hasDisplayStand: true, hasSideChips: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mana Coin',
            values: { rarity: 'rare', accentColor: '', thickness: 0.75, hasDisplayStand: false, hasSideChips: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Champion Medallion',
            values: { rarity: 'legendary', accentColor: '', thickness: 1.35, hasDisplayStand: true, hasSideChips: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Arcane Token',
            values: { rarity: 'epic', accentColor: '#00E5FF', thickness: 1.05, hasDisplayStand: true, hasSideChips: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tabletop Chip Stack',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', thickness: 1.20, hasDisplayStand: false, hasSideChips: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['tabletop_card_deck_box', 'polyhedral_dice_set', 'mana_crystal_counter', 'velvet_dice_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const thickness = clamp(options.thickness, 0.75, 1.35, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasSideChips = options.hasSideChips !== undefined ? Boolean(options.hasSideChips) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, thickness, hasDisplayStand, hasSideChips, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { enamel: '#254C8A', rim: '#B8C4D0', darkTrim: '#343D4B', gem: '#00E5FF', velvet: '#1F3A68', wood: '#7C5332', chip: '#2F6FD6' },
        epic: { enamel: '#462C7A', rim: '#D4A24C', darkTrim: '#38304A', gem: '#C77DFF', velvet: '#5A2248', wood: '#6E4726', chip: '#6A3FB5' },
        legendary: { enamel: '#8E2334', rim: '#E6B84C', darkTrim: '#3E2B30', gem: '#FF9E2C', velvet: '#6B1D2A', wood: '#5A3A22', chip: '#C93B4B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rToken = 0.172 * S;
    const halfT = 0.026 * thickness * S;
    const standH = hasDisplayStand ? 0.044 * S : 0;
    const L = strictLayout({
        S,
        rToken,
        rFace: rToken * 0.74,
        rCore: rToken * 0.23,
        halfT,
        enamelHalfT: Math.max(0.010 * S, halfT - 0.007 * S),
        standH,
        standW: rToken * 1.66,
        standD: halfT * 4.4 + 0.036 * S,
        tokenCenterY: hasDisplayStand ? (standH + rToken - 0.016 * S) : (rToken + 0.008 * S),
        rChip: rToken * 0.35,
        chipH: 0.018 * S,
        chipX: rToken * 1.34,
        chipZ: -halfT * 1.1
    });

    const matEnamel = makeMat('mat_token_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
    });
    const matRim = makeMat('mat_token_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDarkTrim = makeMat('mat_token_dark_trim', 'secondary_trim', {
        color: pal.darkTrim, roughness: 0.54, metalness: 0.28, hdrMetalness: 0.55
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matChip = makeMat('mat_side_chip', 'primary_surface', {
        color: pal.chip, roughness: 0.46, metalness: 0.05, aoMode: 'warm'
    });
    const matGem = makeMat('mat_gem_core', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const drawTokenEmblem = (ctx, w, h, isBack) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx.clearRect(0, 0, w, h);

        const grad = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
        grad.addColorStop(0, isBack ? 'rgba(255,246,229,0.16)' : 'rgba(255,246,229,0.22)');
        grad.addColorStop(0.75, 'rgba(0,0,0,0.0)');
        grad.addColorStop(1, 'rgba(0,0,0,0.34)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.rim;
        ctx.lineWidth = w * 0.026;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        const ticks = isBack ? 12 : 16;
        for (let i = 0; i < ticks; i++) {
            const a = (i / ticks) * Math.PI * 2;
            const r0 = i % 2 === 0 ? r * 0.70 : r * 0.74;
            const r1 = r * 0.88;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFF6E5';
        ctx.strokeStyle = pal.rim;
        ctx.lineWidth = w * 0.014;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + (isBack ? Math.PI * 0.25 : 0);
            ctx.save();
            ctx.translate(cx + Math.cos(a) * r * 0.56, cy + Math.sin(a) * r * 0.56);
            ctx.rotate(a + Math.PI * 0.5);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.13);
            ctx.lineTo(r * 0.08, 0);
            ctx.lineTo(0, r * 0.10);
            ctx.lineTo(-r * 0.08, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }

        if (!isBack) {
            ctx.strokeStyle = gemHex;
            ctx.lineWidth = w * 0.012;
            ctx.beginPath();
            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
                const rr = i % 2 === 0 ? r * 0.62 : r * 0.40;
                const px = cx + Math.cos(a) * rr;
                const py = cy + Math.sin(a) * rr;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();

            ctx.fillStyle = '#FFF6E5';
            ctx.font = `bold ${Math.round(w * 0.09)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const badge = rarity === 'legendary' ? 'III' : (rarity === 'epic' ? 'II' : 'I');
            ctx.fillText(badge, cx, cy + r * 0.58, w * 0.26);
        } else {
            ctx.strokeStyle = pal.rim;
            ctx.lineWidth = w * 0.012;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.46, 0, Math.PI * 2);
            ctx.stroke();
        }
    };

    const matDecalFront = makeCanvasDecal('mat_token_decal_front', (ctx, w, h) => drawTokenEmblem(ctx, w, h, false), {
        size: 512, clipCircle: true, transparent: true, roughness: 0.34, metalness: 0.22
    });
    const matDecalBack = makeCanvasDecal('mat_token_decal_back', (ctx, w, h) => drawTokenEmblem(ctx, w, h, true), {
        size: 512, clipCircle: true, transparent: true, roughness: 0.36, metalness: 0.20
    });
    const matDecalChip = makeCanvasDecal('mat_chip_decal_top', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.44);
        ctx.lineTo(cx + r * 0.32, cy);
        ctx.lineTo(cx, cy + r * 0.44);
        ctx.lineTo(cx - r * 0.32, cy);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.36, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_token_enamel) matByName.mat_token_enamel.color.set(p.enamel);
        if (matByName.mat_token_rim) matByName.mat_token_rim.color.set(p.rim);
        if (matByName.mat_token_dark_trim) matByName.mat_token_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_side_chip) matByName.mat_side_chip.color.set(p.chip);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(g);
            setDayEmissive(matByName.mat_gem_core, g, 0.30);
            setNightEmissive(matByName.mat_gem_core, g, 1.45);
        }
    });

    const enamelGeo = makeLatheProfile([
        [0, -L.enamelHalfT], [L.rFace, -L.enamelHalfT], [L.rFace, L.enamelHalfT], [0, L.enamelHalfT]
    ], 28);
    const enamelMesh = markNamedPart(makeMesh('token_enamel_plate', enamelGeo, matEnamel));
    enamelMesh.position.set(0, L.tokenCenterY, 0);
    enamelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(enamelMesh);
    enamelGeo.dispose();

    const rInnerLip = L.rFace - 0.005 * S;
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rInnerLip, -L.enamelHalfT - 0.002 * S],
        [L.rFace + 0.006 * S, -L.halfT],
        [L.rToken - 0.012 * S, -L.halfT],
        [L.rToken, -L.halfT * 0.72],
        [L.rToken, L.halfT * 0.72],
        [L.rToken - 0.012 * S, L.halfT],
        [L.rFace + 0.006 * S, L.halfT],
        [rInnerLip, L.enamelHalfT + 0.002 * S],
        [rInnerLip, -L.enamelHalfT - 0.002 * S]
    ], 28));
    const rimMesh = markNamedPart(makeMesh('token_outer_rim', rimGeo, matRim));
    rimMesh.position.set(0, L.tokenCenterY, 0);
    rimMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const chHalfT = L.halfT * 0.36;
    const chGeo = makeLatheProfile([
        [L.rToken - 0.004 * S, -chHalfT],
        [L.rToken + 0.004 * S, -chHalfT * 0.85],
        [L.rToken + 0.004 * S, chHalfT * 0.85],
        [L.rToken - 0.004 * S, chHalfT],
        [L.rToken - 0.004 * S, -chHalfT]
    ], 28);
    const chMesh = makeMesh('token_edge_channel', chGeo, matDarkTrim);
    chMesh.position.set(0, L.tokenCenterY, 0);
    chMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(chMesh);
    chGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, L.halfT * 1.72, 0.005 * S, 2, 2.3));
    for (let i = 0; i < 8; i++) {
        const ang = ((i * 45) + 22.5) * (Math.PI / 180);
        const lug = makeMesh(`token_edge_lug_${i + 1}`, lugGeo, matRim);
        lug.position.set(
            Math.cos(ang) * (L.rToken - 0.002 * S),
            L.tokenCenterY + Math.sin(ang) * (L.rToken - 0.002 * S),
            0
        );
        lug.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const rStudRing = (L.rFace + L.rToken) * 0.50;
    for (let i = 0; i < 4; i++) {
        const ang = (i * 90 + 45) * (Math.PI / 180);
        const sx = Math.cos(ang) * rStudRing;
        const sy = L.tokenCenterY + Math.sin(ang) * rStudRing;
        for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
            const stud = makeMesh(`token_rim_stud_${tag}_${i + 1}`, studGeo, matRim);
            stud.position.set(sx, sy, sgn * (L.halfT + 0.002 * S));
            stud.scale.set(1, 1, 0.65);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const crownPts = [
        [-0.044 * S, -0.012 * S],
        [-0.032 * S, 0.034 * S],
        [-0.014 * S, 0.018 * S],
        [0, 0.052 * S],
        [0.014 * S, 0.018 * S],
        [0.032 * S, 0.034 * S],
        [0.044 * S, -0.012 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.halfT * 1.15, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
    const crownMesh = markNamedPart(makeMesh('token_crown_crest', crownGeo, matRim));
    crownMesh.position.set(0, L.tokenCenterY + L.rToken - 0.012 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCore * 1.38, 0],
        [L.rCore * 1.24, 0.011 * S],
        [L.rCore * 0.92, 0.011 * S],
        [L.rCore * 0.85, 0.003 * S],
        [0, 0.003 * S]
    ], 8));
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const bezel = makeMesh(`token_core_bezel_${tag}`, bezelGeo, matRim);
        bezel.position.set(0, L.tokenCenterY, sgn * (L.enamelHalfT - 0.002 * S));
        bezel.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.tokenCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: roleProfile.idleMotion?.spinRpm || 12, spinAxis: 'z' }
    });

    const rawGemGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawGemGeo.scale(1.0, 1.18, 0.56);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo));
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const gemMesh = markNamedPart(makeMesh(`token_core_gem_${tag}`, gemGeo, matGem));
        gemMesh.position.set(0, 0, sgn * (L.enamelHalfT + 0.006 * S));
        corePivot.add(gemMesh);
    }
    gemGeo.dispose();

    const decalDiam = L.rFace * 1.80;
    mountSurfaceDecal('token_decal_front', enamelMesh, matDecalFront, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('token_decal_back', enamelMesh, matDecalBack, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    if (hasDisplayStand) {
        const plinthGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.008 * S, 2, 2.3, 0.92);
        const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, L.standH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const velGeo = makeRoundedBox(L.standW - 0.030 * S, 0.012 * S, L.standD - 0.030 * S, 0.004 * S, 2, 2.3);
        const velMesh = makeMesh('stand_velvet_pad', velGeo, matVelvet);
        velMesh.position.set(0, L.standH + 0.002 * S, 0);
        animGroup.add(velMesh);
        velGeo.dispose();

        const armGeo = makeRoundedBox(0.036 * S, 0.068 * S, L.halfT * 2.55, 0.007 * S, 2, 2.3);
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const arm = makeMesh(`stand_cradle_arm_${tag}`, armGeo, matWood);
            arm.position.set(sgn * (L.rToken * 0.54), L.standH + 0.022 * S, 0);
            arm.rotation.z = sgn * 0.38;
            animGroup.add(arm);
        }
        armGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.2));
        for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
            const clasp = makeMesh(`stand_brass_clasp_${tag}`, claspGeo, matRim);
            clasp.position.set(0, L.standH + 0.014 * S, sgn * (L.halfT + 0.010 * S));
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.2));
        const plaqueMesh = makeMesh('stand_front_plaque', plaqueGeo, matRim);
        plaqueMesh.position.set(0, L.standH * 0.48, L.standD * 0.48 + 0.004 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        makeStrutBetween(
            'stand_rear_brace',
            [0, L.standH * 0.65, -L.standD * 0.36],
            [0, L.tokenCenterY - L.rToken * 0.52, -L.halfT * 0.72],
            [0.008 * S, 0.007 * S],
            matRim,
            { embed: 0.012 * S, parent: animGroup }
        );
    }

    if (hasSideChips) {
        const chipBodyGeo = makeLatheProfile([
            [0, 0], [L.rChip * 0.86, 0], [L.rChip * 0.86, L.chipH], [0, L.chipH]
        ], 20);
        const chipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rChip * 0.82, 0.001 * S],
            [L.rChip, 0.002 * S],
            [L.rChip, L.chipH - 0.002 * S],
            [L.rChip * 0.82, L.chipH - 0.001 * S],
            [L.rChip * 0.82, 0.001 * S]
        ], 20));

        const chip1 = markNamedPart(makeMesh('side_chip_1_body', chipBodyGeo, matChip));
        chip1.position.set(L.chipX, 0, L.chipZ);
        animGroup.add(chip1);

        const chip1Rim = makeMesh('side_chip_1_rim', chipRimGeo, matRim);
        chip1Rim.position.set(L.chipX, 0, L.chipZ);
        animGroup.add(chip1Rim);

        const c2x = L.chipX + 0.009 * S;
        const c2z = L.chipZ + 0.011 * S;
        const chip2 = markNamedPart(makeMesh('side_chip_2_body', chipBodyGeo, matEnamel));
        chip2.position.set(c2x, L.chipH, c2z);
        animGroup.add(chip2);

        const chip2Rim = makeMesh('side_chip_2_rim', chipRimGeo, matRim);
        chip2Rim.position.set(c2x, L.chipH, c2z);
        animGroup.add(chip2Rim);

        mountSurfaceDecal('side_chip_2_decal', chip2, matDecalChip, [L.rChip * 1.48, L.rChip * 1.48], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        chipBodyGeo.dispose();
        chipRimGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.tokenCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_token_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}