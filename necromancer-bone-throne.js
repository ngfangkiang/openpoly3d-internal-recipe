// Asset: necromancer_bone_throne | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Towering dark-fantasy ossuary throne with fanning bone ribcage, horned skull crest, soul crystal core, and sliding reliquary drawer.
export const meta = {
    id: 'necromancer_bone_throne',
    name: 'Necromancer Bone Throne',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['throne_seating', 'openable_drawer', 'arcane_altar', 'soul_brazier'],
    sceneTags: ['throne', 'necromancer', 'bone', 'skull', 'dungeon', 'dark_fantasy', 'gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_ivory_obsidian', options: ['aged_ivory_obsidian', 'ashen_crypt_iron', 'blood_bone_crimson'] },
        backrestHeight: { type: 'number', group: 'proportion', default: 1.95, min: 1.55, max: 2.35, step: 0.10 },
        ribPairs: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSoulBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Ossuary Throne', values: { colorway: 'aged_ivory_obsidian', backrestHeight: 1.95, ribPairs: 5, hasSoulBraziers: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crypt Acolyte Seat', values: { colorway: 'ashen_crypt_iron', backrestHeight: 1.55, ribPairs: 3, hasSoulBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Lich Throne', values: { colorway: 'blood_bone_crimson', backrestHeight: 2.35, ribPairs: 7, hasSoulBraziers: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Soul Awakening', values: { colorway: 'aged_ivory_obsidian', backrestHeight: 2.05, ribPairs: 6, hasSoulBraziers: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Catacomb Dais', values: { colorway: 'ashen_crypt_iron', backrestHeight: 1.85, ribPairs: 4, hasSoulBraziers: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['necromancer_soul_brazier', 'ossuary_reliquary_chest', 'lich_ritual_lectern', 'crypt_bone_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_ivory_obsidian', 'ashen_crypt_iron', 'blood_bone_crimson'], 'aged_ivory_obsidian');
    const backrestHeight = clamp(options.backrestHeight, 1.55, 2.35, 1.95);
    const ribPairs = clampInt(options.ribPairs, 3, 7, 5);
    const hasSoulBraziers = options.hasSoulBraziers !== undefined ? Boolean(options.hasSoulBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, backrestHeight, ribPairs, hasSoulBraziers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aged_ivory_obsidian: { bone: '#DDD0B6', boneDark: '#AA987C', stone: '#343946', iron: '#2A2F3A', brass: '#C49A4B', velvet: '#4E1D38', glow: '#2CF5A5' },
        ashen_crypt_iron: { bone: '#C8CDD4', boneDark: '#8D95A2', stone: '#282C36', iron: '#3E4756', brass: '#98A8BA', velvet: '#1F314F', glow: '#00E5FF' },
        blood_bone_crimson: { bone: '#E2C9BA', boneDark: '#A0786A', stone: '#2D2429', iron: '#2C2227', brass: '#CF8F3E', velvet: '#7E1A2A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_ivory_obsidian;

    const L = strictLayout({
        S,
        daisLowW: 1.38 * S, daisLowD: 1.18 * S, daisLowH: 0.095 * S,
        daisUpW: 1.14 * S, daisUpD: 0.96 * S, daisUpH: 0.090 * S,
        daisTopY: 0.175 * S,
        pedW: 0.82 * S, pedD: 0.72 * S, pedH: 0.28 * S,
        seatY: 0.455 * S, seatW: 0.88 * S, seatD: 0.76 * S, seatThick: 0.062 * S,
        seatTopY: 0.545 * S,
        drawerW: 0.56 * S, drawerH: 0.165 * S, drawerD: 0.54 * S, drawerStroke: 0.34 * S,
        drawerCenterY: 0.312 * S,
        armX: 0.425 * S, armTopY: 0.785 * S, armFrontZ: 0.32 * S, armBackZ: -0.26 * S,
        backZ: -0.31 * S, backH: backrestHeight * S, backPanelW: 0.72 * S,
        coreY: (backrestHeight - 0.36) * S,
        brazierX: 0.56 * S, brazierZ: -0.24 * S, brazierH: 0.96 * S,
        ribPairs, hasSoulBraziers: hasSoulBraziers ? 1 : 0
    });

    const matBone = makeMat('mat_throne_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matBoneDark = makeMat('mat_throne_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.66, metalness: 0.04, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_throne_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_throne_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_throne_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.75
    });
    const matGlass = makeMat('mat_throne_vial_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });

    const matRunePlaque = makeCanvasDecal('mat_throne_rune_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 4;
        for (let i = 0; i < 7; i++) {
            const cx = 64 + i * 64;
            const cy = h * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx, cy - 26);
            ctx.lineTo(cx + 16, cy);
            ctx.lineTo(cx, cy + 26);
            ctx.lineTo(cx - 16, cy);
            ctx.closePath();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, cy - 16);
            ctx.lineTo(cx, cy + 16);
            ctx.stroke();
        }
    }, {
        width: 512, height: 128, roughness: 0.42, metalness: 0.28,
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.95
    });

    const matRearSigil = makeCanvasDecal('mat_throne_rear_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx.fillStyle = '#20242E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a1 = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const a2 = ((i + 2) / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a1) * rOuter * 0.68, cy + Math.sin(a1) * rOuter * 0.68);
            ctx.lineTo(cx + Math.cos(a2) * rOuter * 0.68, cy + Math.sin(a2) * rOuter * 0.68);
            ctx.stroke();
        }
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy - 8, rOuter * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#14171E';
        ctx.beginPath();
        ctx.arc(cx - 14, cy - 10, 7, 0, Math.PI * 2);
        ctx.arc(cx + 14, cy - 10, 7, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.34,
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_ivory_obsidian;
        if (matByName.mat_throne_bone) matByName.mat_throne_bone.color.set(p.bone);
        if (matByName.mat_throne_bone_dark) matByName.mat_throne_bone_dark.color.set(p.boneDark);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_brass) matByName.mat_throne_brass.color.set(p.brass);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_throne_glow, p.glow, 0.32);
            setNightEmissive(matByName.mat_throne_glow, p.glow, 1.75);
        }
        if (matByName.mat_throne_rune_plaque) {
            setDayEmissive(matByName.mat_throne_rune_plaque, p.glow, 0.18);
            setNightEmissive(matByName.mat_throne_rune_plaque, p.glow, 0.95);
        }
        if (matByName.mat_throne_rear_sigil) {
            setDayEmissive(matByName.mat_throne_rear_sigil, p.glow, 0.14);
            setNightEmissive(matByName.mat_throne_rear_sigil, p.glow, 0.85);
        }
    });

    const makeOctagonPts = (halfW, halfD, cutRatio = 0.24) => {
        const cx = halfW * (1 - cutRatio), cz = halfD * (1 - cutRatio);
        return [
            [-cx, -halfD], [cx, -halfD], [halfW, -cz], [halfW, cz],
            [cx, halfD], [-cx, halfD], [-halfW, cz], [-halfW, -cz]
        ];
    };

    const buildSkullCluster = (prefix, rSkull, parentNode, posXYZ, rotXYZ = [0, 0, 0], withHorns = false) => {
        const g = makeGroup(`${prefix}_group`);
        g.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
        g.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
        const cranGeo = makeSmoothBlob(rSkull, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.94, scaleY: 1.06, scaleZ: 1.04, seed: Math.round(rSkull * 1000) });
        const cranium = makeMesh(`${prefix}_cranium`, cranGeo, matBone);
        cranium.position.set(0, rSkull * 0.18, -rSkull * 0.05);
        const jaw = makeMesh(`${prefix}_jaw`, makeRoundedBox(rSkull * 1.15, rSkull * 0.72, rSkull * 0.88, rSkull * 0.22, 2, 2.3), matBoneDark);
        jaw.position.set(0, -rSkull * 0.42, rSkull * 0.34);
        const brow = makeMesh(`${prefix}_brow`, makeRoundedBox(rSkull * 1.32, rSkull * 0.28, rSkull * 0.56, rSkull * 0.10, 2, 2.4), matBone);
        brow.position.set(0, rSkull * 0.22, rSkull * 0.62);
        g.add(cranium, jaw, brow);

        const eyeGeo = new THREE.SphereGeometry(rSkull * 0.22, 8, 6);
        const sockGeo = new THREE.SphereGeometry(rSkull * 0.27, 8, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sock = makeMesh(`${prefix}_socket_${tag}`, sockGeo, matIron, false);
            sock.position.set(sgn * rSkull * 0.38, -rSkull * 0.02, rSkull * 0.74);
            const eye = makeMesh(`${prefix}_eye_${tag}`, eyeGeo, matGlow, false);
            eye.position.set(sgn * rSkull * 0.38, -rSkull * 0.02, rSkull * 0.82);
            g.add(sock, eye);
            if (withHorns) {
                const hornPts = [
                    [sgn * rSkull * 0.55, rSkull * 0.55, 0],
                    [sgn * rSkull * 1.35, rSkull * 1.05, -rSkull * 0.25],
                    [sgn * rSkull * 1.95, rSkull * 1.75, -rSkull * 0.10],
                    [sgn * rSkull * 1.65, rSkull * 2.45, rSkull * 0.25]
                ];
                const horn = makeMesh(`${prefix}_horn_${tag}`, makeTaperedTube(hornPts, [rSkull * 0.34, rSkull * 0.24, rSkull * 0.14, rSkull * 0.04], 12, 7), matBoneDark);
                g.add(horn);
            }
        }
        eyeGeo.dispose(); sockGeo.dispose();
        parentNode.add(g);
        return g;
    };

    const daisLowGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(makeOctagonPts(L.daisLowW * 0.5, L.daisLowD * 0.5, 0.22), L.daisLowH, 0.014 * S, { axis: 'y' })));
    const daisLow = markNamedPart(makeMesh('throne_dais_lower', daisLowGeo, matStone));
    daisLow.position.set(0, L.daisLowH * 0.5, 0);

    const daisUpGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(makeOctagonPts(L.daisUpW * 0.5, L.daisUpD * 0.5, 0.20), L.daisUpH, 0.012 * S, { axis: 'y' })));
    const daisUp = markNamedPart(makeMesh('throne_dais_upper', daisUpGeo, matStone));
    daisUp.position.set(0, L.daisLowH + L.daisUpH * 0.5 - 0.010 * S, -0.02 * S);
    animGroup.add(daisLow, daisUp);

    const plaqueFrame = makeMesh('throne_dais_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.072 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matIron);
    mountOnBounds(plaqueFrame, daisLow, '+z', 0.004 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('throne_dais_rune_decal', plaqueFrame, matRunePlaque, [0.51 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 });

    const pedWallT = 0.095 * S;
    const pedSideW = (L.pedW - L.drawerW - 0.024 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pedSide = makeMesh(`throne_pedestal_side_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(pedSideW, L.pedH, L.pedD, 0.014 * S, 2, 2.5)), matStone);
        pedSide.position.set(sgn * (L.pedW * 0.5 - pedSideW * 0.5), L.daisTopY + L.pedH * 0.5 - 0.008 * S, -0.02 * S);
        const cornerBrace = makeMesh(`throne_pedestal_brace_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.pedH + 0.014 * S, 0.055 * S, 0.008 * S, 2, 2.5)), matIron);
        cornerBrace.position.set(sgn * (L.pedW * 0.5 - 0.012 * S), L.daisTopY + L.pedH * 0.5 - 0.008 * S, L.pedD * 0.5 - 0.032 * S);
        animGroup.add(pedSide, cornerBrace);
    }
    const pedBack = markNamedPart(makeMesh('throne_pedestal_back', makeRecessedPanel(L.pedW - 0.04 * S, L.pedH, pedWallT, 0.045 * S, 0.026 * S, 0.008 * S), matStone));
    pedBack.rotation.y = Math.PI;
    pedBack.position.set(0, L.daisTopY + L.pedH * 0.5 - 0.008 * S, -L.pedD * 0.5 + pedWallT * 0.5 - 0.02 * S);
    const pedFloor = makeMesh('throne_pedestal_floor', makeRoundedBox(L.pedW - 0.04 * S, 0.048 * S, L.pedD - 0.04 * S, 0.008 * S, 1, 2.6), matIron);
    pedFloor.position.set(0, L.daisTopY + 0.022 * S, -0.02 * S);
    animGroup.add(pedBack, pedFloor);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_reliquary_pivot', animGroup, [0, L.drawerCenterY, L.pedD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_reliquary_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('reliquary_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matStone));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('reliquary_velvet_liner', makeRoundedBox(L.drawerW - 0.056 * S, 0.016 * S, L.drawerD - 0.056 * S, 0.004 * S, 1, 2.6), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.32, -L.drawerD * 0.5);
    const drawerFront = makeMesh('reliquary_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.009 * S, 2, 2.5)), matIron);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerRing = makeMesh('reliquary_pull_ring', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 6, 12), matBrass);
    drawerRing.position.set(0, -0.012 * S, 0.036 * S);
    const drawerBoss = makeMesh('reliquary_pull_boss', makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.85, seed: 41 }), matBrass);
    drawerBoss.position.set(0, 0.018 * S, 0.028 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerRing, drawerBoss);

    const grimoire = makeMesh('reliquary_grimoire', makeRoundedBox(0.16 * S, 0.042 * S, 0.22 * S, 0.008 * S, 2, 2.4), matVelvet);
    grimoire.position.set(-0.11 * S, -L.drawerH * 0.14, -L.drawerD * 0.52);
    grimoire.rotation.y = (rand() - 0.5) * 0.14;
    const grimoireClasp = makeMesh('reliquary_grimoire_clasp', makeRoundedBox(0.036 * S, 0.046 * S, 0.05 * S, 0.005 * S, 1, 2.5), matBrass);
    grimoireClasp.position.set(0.072 * S, 0, 0);
    grimoire.add(grimoireClasp);
    const vialCoreGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.012 * S], [0.032 * S, 0.042 * S], [0.012 * S, 0.075 * S], [0, 0.078 * S]], 10);
    const vialGlassGeo = makeLatheProfile([[0, 0], [0.034 * S, 0.014 * S], [0.040 * S, 0.046 * S], [0.018 * S, 0.088 * S], [0.024 * S, 0.102 * S], [0, 0.105 * S]], 12);
    const vialCore = makeMesh('reliquary_phylactery_core', vialCoreGeo, matGlow, false);
    vialCore.position.set(0.12 * S, -L.drawerH * 0.24, -L.drawerD * 0.46);
    const vialGlass = makeMesh('reliquary_phylactery_glass', vialGlassGeo, matGlass, false);
    vialGlass.position.set(0.12 * S, -L.drawerH * 0.25, -L.drawerD * 0.46);
    drawerOff.add(grimoire, vialCore, vialGlass);
    vialCoreGeo.dispose(); vialGlassGeo.dispose();

    const seatSlab = markNamedPart(makeMesh('throne_seat_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.018 * S, 2, 2.4)), matStone));
    seatSlab.position.set(0, L.seatY, -0.01 * S);
    const seatCushion = markNamedPart(makeMesh('throne_seat_cushion', makeRoundedBox(0.66 * S, 0.076 * S, 0.56 * S, 0.032 * S, 3, 2.2), matVelvet));
    seatCushion.position.set(0, L.seatY + L.seatThick * 0.5 + 0.030 * S, 0.01 * S);
    const seatTrimFront = makeMesh('throne_seat_trim_front', bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.024 * S, 0.030 * S, 0.008 * S, 2, 2.5)), matBrass);
    seatTrimFront.position.set(0, L.seatY + 0.010 * S, L.seatD * 0.5 - 0.006 * S);
    const runnerMesh = makeMesh('throne_velvet_runner', makeSubdividedSheet(0.24 * S, 0.085 * S, 0.012 * S, { segX: 6, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.015 * S, centered: false }), matVelvet);
    runnerMesh.position.set(0, L.seatY + L.seatThick * 0.5 + 0.012 * S, L.seatD * 0.5 + 0.004 * S);
    animGroup.add(seatSlab, seatCushion, seatTrimFront, runnerMesh);

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armPillarPts = [
            [sgn * (L.armX + 0.02 * S), L.daisTopY - 0.01 * S, L.armFrontZ - 0.06 * S],
            [sgn * (L.armX + 0.04 * S), L.seatY + 0.06 * S, L.armFrontZ - 0.08 * S],
            [sgn * L.armX, L.armTopY - 0.04 * S, L.armFrontZ - 0.05 * S]
        ];
        const armPillar = markNamedPart(makeMesh(`throne_arm_pillar_${tag}`, makeTaperedTube(armPillarPts, [0.064 * S, 0.044 * S, 0.056 * S], 12, 8), matBone));
        const armRailPts = [
            [sgn * (L.armX - 0.06 * S), L.armTopY - 0.02 * S, L.backZ + 0.02 * S],
            [sgn * L.armX, L.armTopY + 0.025 * S, 0.02 * S],
            [sgn * L.armX, L.armTopY - 0.015 * S, L.armFrontZ - 0.02 * S]
        ];
        const armRail = markNamedPart(makeMesh(`throne_arm_rail_${tag}`, makeTaperedTube(armRailPts, [0.052 * S, 0.046 * S, 0.058 * S], 12, 8), matBone));
        animGroup.add(armPillar, armRail);

        makeStrutBetween(`throne_arm_strut_${tag}`, [sgn * (L.pedW * 0.5 - 0.02 * S), L.seatY + 0.01 * S, -0.14 * S], [sgn * L.armX, L.armTopY - 0.02 * S, -0.10 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        buildSkullCluster(`arm_skull_${tag}`, 0.086 * S, animGroup, [sgn * L.armX, L.armTopY + 0.02 * S, L.armFrontZ + 0.02 * S], [0.08, sgn * 0.16, 0], false);

        for (let r = 0; r < 3; r++) {
            const rv = makeMesh(`throne_seat_rivet_${tag}_${r}`, rivetGeo, matBrass, false);
            rv.position.set(sgn * (0.14 + r * 0.10) * S, L.seatY + 0.010 * S, L.seatD * 0.5 + 0.010 * S);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const archPts = [
        [-L.backPanelW * 0.5, 0],
        [L.backPanelW * 0.5, 0],
        [L.backPanelW * 0.44, (L.backH - L.daisTopY) * 0.62],
        [L.backPanelW * 0.24, (L.backH - L.daisTopY) * 0.84],
        [0, (L.backH - L.daisTopY) * 0.96],
        [-L.backPanelW * 0.24, (L.backH - L.daisTopY) * 0.84],
        [-L.backPanelW * 0.44, (L.backH - L.daisTopY) * 0.62]
    ];
    const backSlabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.072 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    const backSlab = markNamedPart(makeMesh('throne_backrest_slab', backSlabGeo, matStone));
    backSlab.position.set(0, L.daisTopY + 0.02 * S, L.backZ - 0.03 * S);
    const backVelvetGeo = makeBeveledExtrude(archPts.map(([x, y]) => [x * 0.78, y * 0.80]), 0.028 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const backVelvet = makeMesh('throne_backrest_velvet', backVelvetGeo, matVelvet);
    backVelvet.position.set(0, L.seatY + 0.02 * S, L.backZ + 0.018 * S);
    animGroup.add(backSlab, backVelvet);

    const rearMedallionGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.21 * S, 0.014 * S], [0.18 * S, 0.026 * S], [0, 0.026 * S]], 16);
    const rearMedallion = markNamedPart(makeMesh('throne_rear_medallion', rearMedallionGeo, matIron));
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, L.seatY + (L.backH - L.seatY) * 0.44, L.backZ - 0.066 * S);
    animGroup.add(rearMedallion);
    mountSurfaceDecal('throne_rear_sigil_decal', rearMedallion, matRearSigil, [0.32 * S, 0.32 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });
    rearMedallionGeo.dispose();

    const spinePts = [
        [0, L.daisTopY, L.backZ - 0.06 * S],
        [0, L.seatY + 0.25 * S, L.backZ - 0.02 * S],
        [0, L.seatY + (L.backH - L.seatY) * 0.55, L.backZ - 0.05 * S],
        [0, L.backH - 0.14 * S, L.backZ + 0.02 * S]
    ];
    const spineMesh = markNamedPart(makeMesh('throne_dorsal_spine', makeTaperedTube(spinePts, [0.068 * S, 0.056 * S, 0.052 * S, 0.044 * S], 16, 8), matBone));
    animGroup.add(spineMesh);

    const vertCount = ribPairs + 2;
    for (let v = 0; v < vertCount; v++) {
        const t = (v + 0.5) / vertCount;
        const vy = L.seatY + 0.06 * S + t * (L.backH - L.seatY - 0.24 * S);
        const vert = makeMesh(`throne_vertebra_${v}`, makeRoundedBox(0.115 * S, 0.056 * S, 0.110 * S, 0.016 * S, 2, 2.3), matBoneDark);
        vert.position.set(0, vy, L.backZ - 0.04 * S);
        const dorsalSpike = makeMesh(`throne_vertebra_spike_${v}`, makeTaperedTube([[0, vy, L.backZ - 0.07 * S], [0, vy - 0.025 * S, L.backZ - 0.17 * S]], [0.028 * S, 0.008 * S], 6, 6), matBone);
        animGroup.add(vert, dorsalSpike);
    }

    for (let i = 0; i < ribPairs; i++) {
        const u = ribPairs > 1 ? i / (ribPairs - 1) : 0.5;
        const ry = L.seatY + 0.24 * S + u * (L.backH - L.seatY - 0.42 * S);
        const spanX = (0.36 + Math.sin(u * Math.PI * 0.82) * 0.30 + u * 0.08) * S;
        const fwdZ = (0.12 + (1 - u) * 0.08) * S;
        const liftY = (0.04 + u * 0.18) * S;
        const rRibBase = (0.036 - u * 0.006) * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ribPts = [
                [sgn * 0.04 * S, ry, L.backZ - 0.02 * S],
                [sgn * spanX * 0.62, ry + liftY * 0.35, L.backZ - 0.01 * S],
                [sgn * spanX, ry + liftY * 0.85, L.backZ + fwdZ * 0.55],
                [sgn * (spanX * 0.86), ry + liftY * 1.15, L.backZ + fwdZ]
            ];
            const rib = makeMesh(`throne_rib_${i}_${tag}`, makeTaperedTube(ribPts, [rRibBase, rRibBase * 0.88, rRibBase * 0.62, 0.010 * S], 12, 7), i % 2 === 0 ? matBone : matBoneDark);
            animGroup.add(rib);
        }
    }

    const crownPtsL = [
        [-0.08 * S, L.backH - 0.26 * S, L.backZ],
        [-0.36 * S, L.backH - 0.10 * S, L.backZ + 0.04 * S],
        [-0.24 * S, L.backH + 0.16 * S, L.backZ + 0.08 * S],
        [0, L.backH + 0.24 * S, L.backZ + 0.06 * S]
    ];
    const crownPtsR = crownPtsL.map(([x, y, z]) => [-x, y, z]);
    const crownL = markNamedPart(makeMesh('throne_crown_arch_l', makeTaperedTube(crownPtsL, [0.042 * S, 0.036 * S, 0.026 * S, 0.016 * S], 12, 7), matBone));
    const crownR = markNamedPart(makeMesh('throne_crown_arch_r', makeTaperedTube(crownPtsR, [0.042 * S, 0.036 * S, 0.026 * S, 0.016 * S], 12, 7), matBone));
    animGroup.add(crownL, crownR);

    buildSkullCluster('crown_lich_skull', 0.125 * S, animGroup, [0, L.backH - 0.02 * S, L.backZ + 0.09 * S], [0.10, 0, 0], true);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY + 0.42 * S, L.backZ + 0.08 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));
    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 0));
    crystalGeo.scale(0.82, 1.48, 0.82);
    const crystalMesh = markNamedPart(makeMesh('soul_crystal_core', crystalGeo, matGlow, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    if (hasSoulBraziers) {
        const bowlGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.095 * S, 0.055 * S], [0.135 * S, 0.115 * S], [0.120 * S, 0.125 * S], [0.082 * S, 0.068 * S], [0, 0.052 * S]], 12);
        const flameGeo = makeFaceted(makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 8, amp: 0.16, freq: 3.0, scaleX: 0.85, scaleY: 1.65, scaleZ: 0.85, seed: 88 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.brazierX, bz = L.brazierZ;
            const stand = markNamedPart(makeMesh(`soul_brazier_stand_${tag}`, makeLatheProfile([[0, 0], [0.095 * S, 0], [0.072 * S, 0.06 * S], [0.036 * S, L.brazierH * 0.52], [0.052 * S, L.brazierH * 0.86], [0.038 * S, L.brazierH], [0, L.brazierH]], 10), matIron));
            stand.position.set(bx, L.daisLowH - 0.015 * S, bz);
            const bowl = makeMesh(`soul_brazier_bowl_${tag}`, bowlGeo, matBrass);
            bowl.position.set(bx, L.daisLowH + L.brazierH - 0.025 * S, bz);
            const flame = makeMesh(`soul_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(bx, L.daisLowH + L.brazierH + 0.095 * S, bz);
            animGroup.add(stand, bowl, flame);

            const chainPts = [
                [bx, L.daisLowH + L.brazierH - 0.08 * S, bz],
                [sgn * (L.brazierX * 0.62), L.daisLowH + L.brazierH - 0.24 * S, bz - 0.06 * S],
                [sgn * 0.12 * S, L.daisLowH + L.brazierH - 0.05 * S, L.backZ - 0.04 * S]
            ];
            const chain = makeMesh(`soul_brazier_chain_${tag}`, makeTaperedTube(chainPts, [0.014 * S, 0.014 * S, 0.014 * S], 10, 6), matIron);
            animGroup.add(chain);
        }
        bowlGeo.dispose(); flameGeo.dispose();
    }

    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', animGroup, [0, L.backH + 0.24 * S, L.backZ + 0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.armX, L.armTopY + 0.12 * S, L.armFrontZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, [-L.armX, L.armTopY + 0.12 * S, L.armFrontZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_throne_dais_base', type: 'box', parentNode: animGroup,
        center: [0, L.seatY * 0.55, 0],
        halfExtents: [L.daisLowW * 0.5, L.seatY * 0.55, L.daisLowD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_throne_backrest', type: 'box', parentNode: animGroup,
        center: [0, (L.seatY + L.backH) * 0.5, L.backZ],
        halfExtents: [L.backPanelW * 0.62, (L.backH - L.seatY) * 0.52, 0.18 * S],
        layer: 'prop'
    });
    addAutoCollider(drawerOff, { name: 'col_reliquary_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}