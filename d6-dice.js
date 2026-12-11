// Asset: d6_dice | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Opposite-faces-sum-to-7 D6
// Primary: G2 rounded vinyl/resin cube -> Secondary: 6 recessed face inlays -> Tertiary: 21 sculpted gem pips, brass corner brackets & optional velvet display stand

export const meta = {
    id: 'd6_dice',
    name: 'Stylized D6 Dice',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.26,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'boardgame_die', 'throwable_prop'],
    sceneTags: ['dice', 'd6', 'boardgame', 'tabletop', 'pickup', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ivory_classic',
            options: ['ivory_classic', 'crimson_casino', 'royal_obsidian', 'emerald_relic']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        cornerBevel: { type: 'number', group: 'proportion', default: 0.18, min: 0.10, max: 0.26, step: 0.04 },
        hasTrimFrame: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory Heirloom D6',
            values: { colorway: 'ivory_classic', accentColor: '', cornerBevel: 0.18, hasTrimFrame: true, hasDisplayStand: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Casino Die',
            values: { colorway: 'crimson_casino', accentColor: '', cornerBevel: 0.12, hasTrimFrame: false, hasDisplayStand: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Royal Obsidian Trophy D6',
            values: { colorway: 'royal_obsidian', accentColor: '', cornerBevel: 0.22, hasTrimFrame: true, hasDisplayStand: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Relic D6',
            values: { colorway: 'emerald_relic', accentColor: '#00E5FF', cornerBevel: 0.20, hasTrimFrame: true, hasDisplayStand: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Cushioned Crimson Die',
            values: { colorway: 'crimson_casino', accentColor: '#FF9E2C', cornerBevel: 0.26, hasTrimFrame: false, hasDisplayStand: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['d20_polyhedral_dice', 'chess_king_piece', 'tabletop_dice_tray', 'wooden_meeple_token'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_classic', 'crimson_casino', 'royal_obsidian', 'emerald_relic'], 'ivory_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cornerBevel = clamp(options.cornerBevel, 0.10, 0.26, 0.18);
    const hasTrimFrame = options.hasTrimFrame !== undefined ? Boolean(options.hasTrimFrame) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, cornerBevel, hasTrimFrame, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ivory_classic: {
            body: '#F5EFE2',
            inlay: '#E4D8C1',
            metal: '#D4A24C',
            pip: '#2A2F38',
            pipGlow: '#FF9E2C',
            wood: '#6E4726',
            velvet: '#8B2635'
        },
        crimson_casino: {
            body: '#B8293D',
            inlay: '#8F1D2E',
            metal: '#E2B85C',
            pip: '#FFF6E5',
            pipGlow: '#FF9E2C',
            wood: '#5A3A22',
            velvet: '#233D2C'
        },
        royal_obsidian: {
            body: '#2C323D',
            inlay: '#1E232B',
            metal: '#D4A24C',
            pip: '#2F6FD6',
            pipGlow: '#00E5FF',
            wood: '#4A301D',
            velvet: '#2F4A7D'
        },
        emerald_relic: {
            body: '#2B6E4B',
            inlay: '#1E5237',
            metal: '#C9B37E',
            pip: '#00E5FF',
            pipGlow: '#00E5FF',
            wood: '#5C3C24',
            velvet: '#3B2848'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.ivory_classic;
    const pipHex = resolveHex(accentColor, pal.pip);
    const glowHex = resolveHex(accentColor, pal.pipGlow);

    const dieSize = 0.34 * S;
    const half = dieSize * 0.5;
    const rCorner = dieSize * cornerBevel;
    const faceW = dieSize * (1.0 - cornerBevel * 1.65);
    const plateDepth = 0.020 * S;
    const recessDepth = 0.006 * S;
    const plateBorder = faceW * 0.085;
    const plateOffset = half + 0.002 * S;
    const pipBaseOffset = plateOffset + plateDepth * 0.5 - recessDepth;
    const standH = 0.056 * S;
    const standCushionLift = 0.006 * S;
    const dieCenterY = hasDisplayStand
        ? (standH + standCushionLift + half + 0.012 * S)
        : (half + 0.012 * S);

    const L = strictLayout({
        S,
        dieSize,
        half,
        rCorner,
        faceW,
        plateDepth,
        recessDepth,
        plateBorder,
        plateOffset,
        pipBaseOffset,
        pipStep: faceW * 0.255,
        rPip: faceW * 0.092,
        pipHeight: 0.009 * S,
        standH,
        rStand: dieSize * 0.78,
        rFoot: 0.022 * S,
        dieCenterY
    });

    const matBody = makeMat('mat_dice_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.36,
        metalness: 0.04,
        clearcoat: 0.32,
        clearcoatRoughness: 0.16,
        weathering: roleProfile.weatheringPreset
    });
    const matInlay = makeMat('mat_dice_inlay', 'secondary_trim', {
        color: pal.inlay,
        roughness: 0.64,
        metalness: 0.03
    });
    const matMetal = makeMat('mat_dice_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPip = makeMat('mat_dice_pip', 'emissive_core', {
        color: pipHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const plaqueDecalMat = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3A2A14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C275';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF2CC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('D6 · HERO DIE', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_classic;
        const pHex = rHex(applied.accentColor, p.pip);
        const gHex = rHex(applied.accentColor, p.pipGlow);
        if (matByName.mat_dice_body) matByName.mat_dice_body.color.set(p.body);
        if (matByName.mat_dice_inlay) matByName.mat_dice_inlay.color.set(p.inlay);
        if (matByName.mat_dice_metal) matByName.mat_dice_metal.color.set(p.metal);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_dice_pip) {
            matByName.mat_dice_pip.color.set(pHex);
            setDayEmissive(matByName.mat_dice_pip, gHex, 0.08);
            setNightEmissive(matByName.mat_dice_pip, gHex, 1.35);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.dieCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-180, 180], y: [-180, 180], z: [-180, 180] }
    });

    const bodyGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.dieSize, L.dieSize, L.dieSize, L.rCorner, { segments: 3, smoothness: 2.35 }),
        0.08
    );
    const bodyMesh = markNamedPart(makeMesh('d6_body_core', bodyGeo, matBody));
    corePivot.add(bodyMesh);
    bodyGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(
        makeLatheProfile([
            [0, -0.004 * S],
            [L.rPip * 0.96, -0.004 * S],
            [L.rPip, 0.001 * S],
            [L.rPip * 0.86, L.pipHeight * 0.65],
            [L.rPip * 0.45, L.pipHeight * 0.95],
            [0, L.pipHeight]
        ], 12),
        0.06
    );

    const pipRingGeo = bakeConvexEdgeHighlight(
        makeLatheProfile([
            [L.rPip * 0.94, -0.003 * S],
            [L.rPip * 1.24, -0.003 * S],
            [L.rPip * 1.26, 0.0035 * S],
            [L.rPip * 1.02, 0.0045 * S],
            [L.rPip * 0.94, 0.002 * S]
        ], 12),
        0.08
    );

    const faceSpecs = [
        {
            id: 'top_6',
            face: '+y',
            dims: [L.faceW, L.plateDepth, L.faceW],
            platePos: [0, L.plateOffset, 0],
            pipRot: [0, 0, 0],
            toPos: (u, v) => [u, L.pipBaseOffset, v],
            pips: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]],
            pipScale: 0.92
        },
        {
            id: 'bot_1',
            face: '-y',
            dims: [L.faceW, L.plateDepth, L.faceW],
            platePos: [0, -L.plateOffset, 0],
            pipRot: [Math.PI, 0, 0],
            toPos: (u, v) => [u, -L.pipBaseOffset, v],
            pips: [[0, 0]],
            pipScale: 1.45
        },
        {
            id: 'front_5',
            face: '+z',
            dims: [L.faceW, L.faceW, L.plateDepth],
            platePos: [0, 0, L.plateOffset],
            pipRot: [Math.PI * 0.5, 0, 0],
            toPos: (u, v) => [u, v, L.pipBaseOffset],
            pips: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
            pipScale: 0.96
        },
        {
            id: 'back_2',
            face: '-z',
            dims: [L.faceW, L.faceW, L.plateDepth],
            platePos: [0, 0, -L.plateOffset],
            pipRot: [-Math.PI * 0.5, 0, 0],
            toPos: (u, v) => [u, v, -L.pipBaseOffset],
            pips: [[-1, 1], [1, -1]],
            pipScale: 1.08
        },
        {
            id: 'left_3',
            face: '+x',
            dims: [L.plateDepth, L.faceW, L.faceW],
            platePos: [L.plateOffset, 0, 0],
            pipRot: [0, 0, -Math.PI * 0.5],
            toPos: (u, v) => [L.pipBaseOffset, v, u],
            pips: [[-1, 1], [0, 0], [1, -1]],
            pipScale: 1.02
        },
        {
            id: 'right_4',
            face: '-x',
            dims: [L.plateDepth, L.faceW, L.faceW],
            platePos: [-L.plateOffset, 0, 0],
            pipRot: [0, 0, Math.PI * 0.5],
            toPos: (u, v) => [-L.pipBaseOffset, v, u],
            pips: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
            pipScale: 1.00
        }
    ];

    for (const spec of faceSpecs) {
        const plateGeo = bakeConvexEdgeHighlight(
            makeRecessedPanel(
                spec.dims[0], spec.dims[1], spec.dims[2],
                L.plateBorder, L.recessDepth, 0.003 * S,
                { upAxis: spec.face }
            ),
            0.06
        );
        const plateMat = hasTrimFrame ? matMetal : matInlay;
        const plateMesh = markNamedPart(makeMesh(`d6_face_plate_${spec.id}`, plateGeo, plateMat));
        plateMesh.position.set(spec.platePos[0], spec.platePos[1], spec.platePos[2]);
        corePivot.add(plateMesh);
        plateGeo.dispose();

        for (let pi = 0; pi < spec.pips.length; pi++) {
            const [gu, gv] = spec.pips[pi];
            const pos = spec.toPos(gu * L.pipStep, gv * L.pipStep);
            const pipMesh = makeMesh(`d6_pip_${spec.id}_${pi + 1}`, pipGeo, matPip);
            pipMesh.position.set(pos[0], pos[1], pos[2]);
            pipMesh.rotation.set(spec.pipRot[0], spec.pipRot[1], spec.pipRot[2]);
            pipMesh.scale.set(spec.pipScale, 1.0, spec.pipScale);
            corePivot.add(pipMesh);

            if (hasTrimFrame || (spec.id === 'bot_1')) {
                const ringMesh = makeMesh(`d6_pip_bezel_${spec.id}_${pi + 1}`, pipRingGeo, matMetal);
                ringMesh.position.set(pos[0], pos[1], pos[2]);
                ringMesh.rotation.set(spec.pipRot[0], spec.pipRot[1], spec.pipRot[2]);
                ringMesh.scale.set(spec.pipScale, 1.0, spec.pipScale);
                corePivot.add(ringMesh);
            }
        }
    }
    pipGeo.dispose();
    pipRingGeo.dispose();

    if (hasTrimFrame) {
        const capSize = Math.max(0.032 * S, L.rCorner * 0.78);
        const capGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeRoundedBox(capSize, capSize, capSize, capSize * 0.28, { segments: 1, smoothness: 2.2 })),
            0.10
        );
        const cOff = L.half - L.rCorner * 0.44;
        let ci = 0;
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    ci++;
                    const cap = makeMesh(`d6_corner_cap_${ci}`, capGeo, matMetal);
                    cap.position.set(sx * cOff, sy * cOff, sz * cOff);
                    corePivot.add(cap);
                }
            }
        }
        capGeo.dispose();
    }

    if (hasDisplayStand) {
        const standGroup = makeGroup('d6_display_stand_group');
        animGroup.add(standGroup);

        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            octPts.push([Math.cos(a) * L.rStand, Math.sin(a) * L.rStand]);
        }
        const plinthGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(octPts, L.standH - 0.010 * S, 0.008 * S, { axis: 'y', bevelSegments: 2 }),
            0.06
        );
        const plinthMesh = markNamedPart(makeMesh('d6_stand_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, 0.010 * S + (L.standH - 0.010 * S) * 0.5, 0);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        const cushionW = L.dieSize * 1.08;
        const cushionGeo = makeRoundedBox(cushionW, 0.020 * S, cushionW, 0.008 * S, { segments: 2, smoothness: 2.3 });
        const cushionMesh = markNamedPart(makeMesh('d6_stand_velvet_pad', cushionGeo, matVelvet));
        cushionMesh.position.set(0, L.standH, 0);
        standGroup.add(cushionMesh);
        cushionGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(
            makeLatheProfile([
                [0, 0],
                [L.rFoot * 0.78, 0],
                [L.rFoot, 0.008 * S],
                [L.rFoot * 0.84, 0.022 * S],
                [0, 0.022 * S]
            ], 10),
            0.06
        );
        const footR = L.rStand * 0.72;
        for (let fi = 0; fi < 4; fi++) {
            const ang = (fi * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`d6_stand_foot_${fi + 1}`, footGeo, matMetal);
            foot.position.set(Math.cos(ang) * footR, 0, Math.sin(ang) * footR);
            standGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.115 * S, 0.036 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.2 }),
            0.08
        );
        const plaqueMesh = markNamedPart(makeMesh('d6_stand_nameplate', plaqueGeo, matMetal));
        plinthMesh.updateMatrixWorld(true);
        plaqueMesh.position.set(0, L.standH * 0.52, L.rStand * Math.cos(Math.PI / 8) - 0.002 * S);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('d6_stand_plaque_text', plaqueMesh, plaqueDecalMat, [0.098 * S, 0.028 * S], {
            face: '+z',
            surfaceOffset: 0.0035,
            parent: standGroup
        });

        addAutoCollider(standGroup, { name: 'col_d6_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_d6_body', type: 'box', parentNode: corePivot, layer: 'pickup' });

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