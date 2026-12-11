// Asset: eight_sided_die | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Faceted tabletop RPG d8 octahedron with engraved numerals, optional gilded edge cage, and velvet display plinth.

export const meta = {
    id: 'eight_sided_die',
    name: 'Eight-Sided Die',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_die', 'polyhedral_d8'],
    sceneTags: ['dice', 'd8', 'octahedron', 'boardgame', 'tabletop', 'rpg', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_cobalt', options: ['royal_cobalt', 'crimson_ruby', 'emerald_jade', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        edgeTrim: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        dieRadius: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.23, step: 0.01 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Cobalt d8', values: { colorway: 'royal_cobalt', accentColor: '', edgeTrim: true, hasDisplayStand: true, dieRadius: 0.18, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Jade Die', values: { colorway: 'emerald_jade', accentColor: '', edgeTrim: false, hasDisplayStand: false, dieRadius: 0.14, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Relic', values: { colorway: 'obsidian_gold', accentColor: '', edgeTrim: true, hasDisplayStand: true, dieRadius: 0.22, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Arcane Luminous d8', values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', edgeTrim: true, hasDisplayStand: true, dieRadius: 0.19, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tabletop Ruby Roll', values: { colorway: 'crimson_ruby', accentColor: '#FF9E2C', edgeTrim: true, hasDisplayStand: false, dieRadius: 0.17, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['twenty_sided_die', 'velvet_dice_tray', 'tabletop_chess_king', 'arcane_deck_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_cobalt', 'crimson_ruby', 'emerald_jade', 'obsidian_gold'], 'royal_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const edgeTrim = options.edgeTrim !== undefined ? Boolean(options.edgeTrim) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const dieRadius = clamp(options.dieRadius, 0.14, 0.23, 0.18);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, edgeTrim, hasDisplayStand, dieRadius, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        royal_cobalt: { body: '#2452B8', inlay: '#1B3A82', metal: '#D8A64A', ink: '#FFF4D2', glow: '#00E5FF', wood: '#6E4726', velvet: '#7A2036' },
        crimson_ruby: { body: '#B5293E', inlay: '#7D192B', metal: '#E0B254', ink: '#FFF6E5', glow: '#FF9E2C', wood: '#5A3820', velvet: '#1F3A52' },
        emerald_jade: { body: '#267D54', inlay: '#195439', metal: '#C9CDD4', ink: '#F5FAFF', glow: '#5BFFB0', wood: '#7C5430', velvet: '#5A2B4C' },
        obsidian_gold: { body: '#2B303A', inlay: '#1E222B', metal: '#E2B44F', ink: '#FFE599', glow: '#FF3B6B', wood: '#4A311E', velvet: '#8C1D35' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDie = dieRadius * S;
    const standH = hasDisplayStand ? 0.088 * S : 0;
    const L = strictLayout({
        S,
        rDie,
        edgeLen: rDie * Math.SQRT2,
        rTri: rDie * Math.sqrt(2 / 3),
        rIn: rDie / Math.sqrt(6),
        inlayDepth: 0.011 * S,
        inlayBevel: 0.003 * S,
        rStrut: 0.0085 * S,
        rCap: 0.018 * S,
        rPoleRing: 0.015 * S,
        standH,
        rPlinth: rDie * 0.94,
        rVelvet: rDie * 0.64,
        rRivet: 0.008 * S,
        dieCenterY: hasDisplayStand ? standH + rDie * 0.88 : rDie / Math.sqrt(3)
    });

    const matBody = makeMat('mat_die_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.08,
        clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matInlay = makeMat('mat_die_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.52, metalness: 0.04
    });
    const matBrass = makeMat('mat_die_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });

    const numDecalMats = {};
    for (let num = 1; num <= 8; num++) {
        const label = String(num);
        const showUnderline = num === 6;
        numDecalMats[num] = makeCanvasDecal(`mat_die_num_${num}`, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            const rOuter = w * 0.44;

            ctx.strokeStyle = pal.metal;
            ctx.lineWidth = Math.max(4, w * 0.028);
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = pal.ink;
            ctx.lineWidth = Math.max(2, w * 0.012);
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = pal.ink;
            ctx.font = `900 ${Math.round(h * 0.50)}px Georgia, serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, cx, cy + h * 0.02, w * 0.62);

            if (showUnderline) {
                ctx.fillStyle = pal.metal;
                ctx.fillRect(cx - w * 0.14, cy + h * 0.27, w * 0.28, h * 0.045);
            }
        }, {
            size: 256,
            roughness: 0.28,
            metalness: 0.35,
            clipCircle: true,
            transparent: true,
            dayEmissive: pal.ink,
            dayEmissiveIntensity: 0.06,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
    }

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B254';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF4D2';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('D8  FATE', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 256, height: 128, roughness: 0.32, metalness: 0.42, transparent: false,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_die_body) matByName.mat_die_body.color.set(p.body);
        if (matByName.mat_die_inlay) matByName.mat_die_inlay.color.set(p.inlay);
        if (matByName.mat_die_brass) matByName.mat_die_brass.color.set(p.metal);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        for (let num = 1; num <= 8; num++) {
            const m = matByName[`mat_die_num_${num}`];
            if (m) {
                setDayEmissive(m, p.ink, 0.06);
                setNightEmissive(m, g, 1.35);
            }
        }
        if (matByName.mat_stand_plaque) {
            setDayEmissive(matByName.mat_stand_plaque, '#000000', 0);
            setNightEmissive(matByName.mat_stand_plaque, g, 0.35);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.dieCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        ...(hasDisplayStand ? { idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 } } : {})
    });

    const restRot = hasDisplayStand
        ? [0, Math.PI * 0.12, 0]
        : [Math.atan(Math.SQRT2), -Math.PI * 0.25, 0];
    const dieOffset = makeOffsetGroup(corePivot, 'die_rest_offset', { rot: restRot, pos: [0, 0, 0] });

    const octGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDie, 0)), 0.18, 0.22);
    dieOffset.add(markNamedPart(makeMesh('die_octahedron_body', octGeo, matBody)));
    octGeo.dispose();

    const verts = {
        top: new THREE.Vector3(0, L.rDie, 0),
        bot: new THREE.Vector3(0, -L.rDie, 0),
        px: new THREE.Vector3(L.rDie, 0, 0),
        nx: new THREE.Vector3(-L.rDie, 0, 0),
        pz: new THREE.Vector3(0, 0, L.rDie),
        nz: new THREE.Vector3(0, 0, -L.rDie)
    };

    const faces = [
        { num: 8, apex: verts.top, b1: verts.pz, b2: verts.px },
        { num: 2, apex: verts.top, b1: verts.nx, b2: verts.pz },
        { num: 6, apex: verts.top, b1: verts.nz, b2: verts.nx },
        { num: 4, apex: verts.top, b1: verts.px, b2: verts.nz },
        { num: 3, apex: verts.bot, b1: verts.px, b2: verts.pz },
        { num: 5, apex: verts.bot, b1: verts.pz, b2: verts.nx },
        { num: 1, apex: verts.bot, b1: verts.nx, b2: verts.nz },
        { num: 7, apex: verts.bot, b1: verts.nz, b2: verts.px }
    ];

    const triScale = 0.72;
    const triPts = [
        [0, L.rTri * triScale],
        [-L.edgeLen * 0.5 * triScale, -L.rIn * triScale],
        [L.edgeLen * 0.5 * triScale, -L.rIn * triScale]
    ];
    const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, L.inlayDepth, L.inlayBevel, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 5, bevelSegments: 3
    }), 0.12, 0.28);
    const decalDiam = L.rIn * triScale * 1.62;

    for (const f of faces) {
        const faceGroup = makeGroup(`die_face_group_${f.num}`);
        const inlayMesh = makeMesh(`die_face_inlay_${f.num}`, inlayGeo, matInlay);
        faceGroup.add(inlayMesh);

        mountSurfaceDecal(`die_numeral_${f.num}`, inlayMesh, numDecalMats[f.num], [decalDiam, decalDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: faceGroup
        });

        const centroid = new THREE.Vector3().add(f.apex).add(f.b1).add(f.b2).multiplyScalar(1 / 3);
        const e1 = new THREE.Vector3().subVectors(f.b1, f.apex);
        const e2 = new THREE.Vector3().subVectors(f.b2, f.apex);
        const zAxis = new THREE.Vector3().crossVectors(e1, e2).normalize();
        const yAxis = new THREE.Vector3().subVectors(f.apex, centroid).normalize();
        const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis).normalize();
        const basis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);

        faceGroup.position.copy(centroid).addScaledVector(zAxis, 0.0012 * S);
        faceGroup.quaternion.setFromRotationMatrix(basis);
        dieOffset.add(faceGroup);
    }
    inlayGeo.dispose();

    const poleCoords = [
        [0, L.rDie, 0], [0, -L.rDie, 0],
        [L.rDie, 0, 0], [-L.rDie, 0, 0],
        [0, 0, L.rDie], [0, 0, -L.rDie]
    ];

    if (edgeTrim) {
        const edges = [
            [verts.top, verts.px], [verts.top, verts.nx], [verts.top, verts.pz], [verts.top, verts.nz],
            [verts.bot, verts.px], [verts.bot, verts.nx], [verts.bot, verts.pz], [verts.bot, verts.nz],
            [verts.px, verts.pz], [verts.pz, verts.nx], [verts.nx, verts.nz], [verts.nz, verts.px]
        ];
        edges.forEach(([a, b], idx) => {
            makeStrutBetween(
                `die_edge_strut_${idx + 1}`,
                [a.x, a.y, a.z], [b.x, b.y, b.z],
                L.rStrut, matBrass,
                { embed: 0.004 * S, radialSeg: 8, parent: dieOffset }
            );
        });

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.rCap * 0.55], [L.rCap * 0.92, -L.rCap * 0.55],
            [L.rCap, 0], [L.rCap * 0.62, L.rCap * 0.58], [0, L.rCap * 0.72]
        ], 8), 0.16, 0.25);
        const upVec = new THREE.Vector3(0, 1, 0);
        poleCoords.forEach(([px, py, pz], idx) => {
            const cap = makeMesh(`die_vertex_cap_${idx + 1}`, capGeo, matBrass);
            const dir = new THREE.Vector3(px, py, pz).normalize();
            cap.position.set(px, py, pz).addScaledVector(dir, -L.rCap * 0.12);
            cap.quaternion.setFromUnitVectors(upVec, dir);
            dieOffset.add(cap);
        });
        capGeo.dispose();
    } else {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.005 * S], [L.rPoleRing, -0.005 * S],
            [L.rPoleRing * 0.72, 0.004 * S], [0, 0.005 * S]
        ], 8), 0.12, 0.25);
        const upVec = new THREE.Vector3(0, 1, 0);
        poleCoords.forEach(([px, py, pz], idx) => {
            const stud = makeMesh(`die_pole_stud_${idx + 1}`, ringGeo, matBrass);
            const dir = new THREE.Vector3(px, py, pz).normalize();
            stud.position.set(px, py, pz).addScaledVector(dir, -0.004 * S);
            stud.quaternion.setFromUnitVectors(upVec, dir);
            dieOffset.add(stud);
        });
        ringGeo.dispose();
    }

    if (hasDisplayStand) {
        const standGroup = makeGroup('die_display_stand');
        animGroup.add(standGroup);

        const woodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlinth, 0], [L.rPlinth, L.standH * 0.30],
            [L.rPlinth * 0.88, L.standH * 0.44], [L.rPlinth * 0.82, L.standH * 0.88],
            [L.rPlinth * 0.72, L.standH], [0, L.standH]
        ], 8), 0.10, 0.25);
        standGroup.add(markNamedPart(makeMesh('stand_wood_base', woodGeo, matWood)));
        woodGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinth * 0.78, L.standH * 0.34], [L.rPlinth * 0.94, L.standH * 0.36],
            [L.rPlinth * 0.94, L.standH * 0.50], [L.rPlinth * 0.78, L.standH * 0.52]
        ], 8), 0.15, 0.25);
        standGroup.add(makeMesh('stand_brass_rim', rimGeo, matBrass));
        rimGeo.dispose();

        const velvetGeo = makeLatheProfile([
            [0, L.standH - 0.004 * S], [L.rVelvet, L.standH - 0.004 * S],
            [L.rVelvet * 0.94, L.standH + 0.012 * S], [0, L.standH + 0.015 * S]
        ], 16);
        standGroup.add(markNamedPart(makeMesh('stand_velvet_pad', velvetGeo, matVelvet)));
        velvetGeo.dispose();

        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.standH + 0.006 * S], [L.rVelvet * 0.36, L.standH + 0.006 * S],
            [L.rVelvet * 0.42, L.standH + 0.032 * S], [L.rVelvet * 0.28, L.standH + 0.044 * S],
            [L.rVelvet * 0.20, L.standH + 0.024 * S], [0, L.standH + 0.020 * S]
        ], 12), 0.14, 0.25);
        standGroup.add(makeMesh('stand_cradle_cup', cupGeo, matBrass));
        cupGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            const clawPts = [
                [c * L.rVelvet * 0.30, L.standH + 0.010 * S, s * L.rVelvet * 0.30],
                [c * L.rVelvet * 0.44, L.standH + 0.028 * S, s * L.rVelvet * 0.44],
                [c * L.rVelvet * 0.52, L.standH + 0.056 * S, s * L.rVelvet * 0.52],
                [c * L.rVelvet * 0.46, L.standH + 0.082 * S, s * L.rVelvet * 0.46]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.008 * S, 0.007 * S, 0.006 * S, 0.004 * S], 10, 6, { profile: 'strap' });
            standGroup.add(makeMesh(`stand_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const rivet = makeMesh(`stand_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(c * L.rPlinth * 0.87, L.standH * 0.43, s * L.rPlinth * 0.87);
            standGroup.add(rivet);
        }
        rivetGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.4), 0.12, 0.25);
        const plaqueMesh = makeMesh('stand_nameplate', plaqueGeo, matBrass);
        plaqueMesh.position.set(0, L.standH * 0.42, L.rPlinth * 0.87);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.074 * S, 0.028 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: standGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.dieCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_d8_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}