// Asset: wooden_sandalwood_beads | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Coiled hand-turned sandalwood prayer beads with carved lotus guru bead, skinned silk tassel, and optional rosewood brocade cushion.

export const meta = {
    id: 'wooden_sandalwood_beads',
    name: 'Wooden Sandalwood Beads',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'talisman_relic'],
    sceneTags: ['sandalwood', 'beads', 'mala', 'relic', 'loot', 'pickup', 'wood', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'red_sandalwood', options: ['red_sandalwood', 'aged_amber', 'ebony_incense'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beadCount: { type: 'number', group: 'proportion', default: 18, min: 12, max: 24, step: 2 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        hasDisplayCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Temple Red Sandalwood', values: { woodFinish: 'red_sandalwood', accentColor: '', beadCount: 18, hasSilkTassel: true, hasDisplayCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Wrist Strand', values: { woodFinish: 'aged_amber', accentColor: '', beadCount: 12, hasSilkTassel: false, hasDisplayCushion: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ebony Mala', values: { woodFinish: 'ebony_incense', accentColor: '', beadCount: 24, hasSilkTassel: true, hasDisplayCushion: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Incense Lantern Glow', values: { woodFinish: 'red_sandalwood', accentColor: '#FF9E2C', beadCount: 18, hasSilkTassel: true, hasDisplayCushion: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Amber Tassel Strand', values: { woodFinish: 'aged_amber', accentColor: '#3B8C5A', beadCount: 16, hasSilkTassel: true, hasDisplayCushion: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_incense_censer', 'lacquered_scroll_box', 'jade_lotus_amulet', 'artisan_tea_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedTube, mountPivotAtLocal, registerJoint, registerStyleUpdater,
        markNamedPart, inferPropVfxRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['red_sandalwood', 'aged_amber', 'ebony_incense'], 'red_sandalwood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beadCount = clampInt(options.beadCount, 12, 24, 18);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const hasDisplayCushion = options.hasDisplayCushion !== undefined ? Boolean(options.hasDisplayCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, beadCount, hasSilkTassel, hasDisplayCushion, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        red_sandalwood: { wood: '#8B452F', woodAlt: '#733522', plinth: '#4A2B1D', silk: '#B5333E', cord: '#9B2934', brass: '#D4A24C', gem: '#3B8C5A' },
        aged_amber: { wood: '#B3783E', woodAlt: '#965F2C', plinth: '#5C3922', silk: '#C4842E', cord: '#9E6520', brass: '#DEB158', gem: '#E88B28' },
        ebony_incense: { wood: '#4C362C', woodAlt: '#38261E', plinth: '#2A1D18', silk: '#2D6B5E', cord: '#235449', brass: '#C89B4B', gem: '#44B89D' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.red_sandalwood;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rBead = 0.024 * S;
    const rGuru = 0.032 * S;
    const circumference = (beadCount - 1) * (rBead * 2.06) + rGuru * 2.35;
    const rLoop = circumference / (2 * Math.PI);
    const plinthH = hasDisplayCushion ? 0.056 * S : 0;
    const cushionTopY = hasDisplayCushion ? 0.078 * S : 0;
    const beadY = hasDisplayCushion ? cushionTopY + rBead * 0.78 : rBead * 0.94;
    const guruY = hasDisplayCushion ? cushionTopY + rGuru * 0.84 : rGuru * 0.94;

    const L = strictLayout({
        S,
        beadCount,
        rBead,
        rGuru,
        rLoop,
        rCord: 0.0055 * S,
        rStand: rLoop + rBead + 0.056 * S,
        rCushion: rLoop + rBead + 0.032 * S,
        plinthH,
        cushionTopY,
        beadY,
        guruY,
        plaqueW: 0.092 * S,
        plaqueH: 0.026 * S
    });

    const matWood = makeMat('mat_sandalwood_bead', 'wood_natural', {
        color: pal.wood, roughness: 0.56, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodAlt = makeMat('mat_sandalwood_alt', 'wood_natural', {
        color: pal.woodAlt, roughness: 0.62, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_rosewood_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.68, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matSilk = makeMat('mat_brocade_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCord = makeMat('mat_braided_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_temple_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_talisman_gem', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.08,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matLotusDecal = makeCanvasDecal('mat_lotus_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3A2316';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE68';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = '#F2D082';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * r * 0.42, cy + Math.sin(a) * r * 0.42);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 0.28, r * 0.12, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFE8B0';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

    const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2518';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D9AA52';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F3CE7B';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SANDALWOOD', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 96, transparent: false, roughness: 0.38, metalness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.red_sandalwood;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_sandalwood_bead) matByName.mat_sandalwood_bead.color.set(p.wood);
        if (matByName.mat_sandalwood_alt) matByName.mat_sandalwood_alt.color.set(p.woodAlt);
        if (matByName.mat_rosewood_plinth) matByName.mat_rosewood_plinth.color.set(p.plinth);
        if (matByName.mat_brocade_silk) matByName.mat_brocade_silk.color.set(p.silk);
        if (matByName.mat_braided_cord) matByName.mat_braided_cord.color.set(p.cord);
        if (matByName.mat_temple_brass) matByName.mat_temple_brass.color.set(p.brass);
        if (matByName.mat_talisman_gem) {
            matByName.mat_talisman_gem.color.set(g);
            setDayEmissive(matByName.mat_talisman_gem, g, 0.16);
            setNightEmissive(matByName.mat_talisman_gem, g, 1.25);
        }
    });

    if (hasDisplayCushion) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.012 * S], [L.rStand * 0.88, 0.012 * S], [L.rStand * 0.96, 0.022 * S],
            [L.rStand, 0.038 * S], [L.rStand * 0.96, L.plinthH], [L.rStand * 0.88, L.plinthH],
            [L.rStand * 0.84, L.plinthH - 0.012 * S], [0, L.plinthH - 0.012 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matPlinth)));
        plinthGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.007 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`stand_plinth_foot_${i + 1}`, footGeo, matBrass);
            foot.position.set(Math.sin(a) * L.rStand * 0.78, 0.011 * S, Math.cos(a) * L.rStand * 0.78);
            foot.rotation.y = a;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, L.plinthH - 0.014 * S], [L.rCushion * 0.90, L.plinthH - 0.014 * S],
            [L.rCushion, L.plinthH + 0.008 * S], [L.rCushion * 0.94, L.cushionTopY + 0.006 * S],
            [L.rLoop, L.cushionTopY - 0.002 * S], [L.rLoop * 0.55, L.cushionTopY + 0.010 * S],
            [0, L.cushionTopY + 0.014 * S]
        ], 22);
        animGroup.add(markNamedPart(makeMesh('stand_brocade_cushion', cushionGeo, matSilk)));
        cushionGeo.dispose();

        const pipePts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            pipePts.push([Math.sin(a) * L.rCushion * 0.97, L.plinthH + 0.016 * S, Math.cos(a) * L.rCushion * 0.97]);
        }
        const pipeGeo = makeTaperedTube(pipePts, 0.0055 * S, 28, 8, { closed: true });
        animGroup.add(makeMesh('stand_cushion_piping', pipeGeo, matBrass));
        pipeGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const stud = makeMesh(`stand_cushion_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.sin(a) * L.rCushion * 0.95, L.plinthH + 0.017 * S, Math.cos(a) * L.rCushion * 0.95);
            stud.rotation.y = a;
            animGroup.add(stud);
        }
        studGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.010 * S, 0.003 * S, 1, 2.5));
        const plaqueMesh = makeMesh('stand_front_plaque', plaqueGeo, matBrass);
        plaqueMesh.position.set(0, 0.036 * S, L.rStand - 0.001 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();
        mountSurfaceDecal('stand_plaque_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.86, L.plaqueH * 0.78], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045
        });
    }

    const cordPts = [];
    for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        const yBlend = Math.max(0, Math.cos(a));
        const cy = L.beadY + (L.guruY - L.beadY) * Math.pow(yBlend, 6);
        cordPts.push([Math.sin(a) * L.rLoop, cy, Math.cos(a) * L.rLoop]);
    }
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 36, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('bead_braided_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const beadGeo = makeLatheProfile([
        [0, -L.rBead * 0.88], [L.rBead * 0.34, -L.rBead * 0.88],
        [L.rBead * 0.82, -L.rBead * 0.62], [L.rBead, 0],
        [L.rBead * 0.82, L.rBead * 0.62], [L.rBead * 0.34, L.rBead * 0.88],
        [0, L.rBead * 0.88]
    ], 12);

    const spacerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S], [L.rBead * 0.76, -0.005 * S], [L.rBead * 0.84, 0],
        [L.rBead * 0.76, 0.005 * S], [0, 0.005 * S]
    ], 10));

    const regularCount = beadCount - 1;
    const dGuru = (L.rGuru * 1.18) / L.rLoop;
    const arcSpan = Math.PI * 2 - dGuru * 2;
    const step = arcSpan / regularCount;
    const idxLeft = Math.round(regularCount * 0.25);
    const idxBack = Math.round(regularCount * 0.50);
    const idxRight = Math.round(regularCount * 0.75);

    for (let i = 0; i < regularCount; i++) {
        const a = dGuru + (i + 0.5) * step;
        const isCardinal = (i === idxLeft || i === idxBack || i === idxRight);
        const bx = Math.sin(a) * L.rLoop;
        const bz = Math.cos(a) * L.rLoop;
        const mat = isCardinal ? matGem : (i % 3 === 0 ? matWoodAlt : matWood);
        const beadMesh = makeMesh(isCardinal ? `cardinal_bead_${i + 1}` : `sandalwood_bead_${i + 1}`, beadGeo, mat);
        beadMesh.position.set(bx, L.beadY, bz);
        const jitter = isCardinal ? 1.06 : (0.96 + rand() * 0.08);
        beadMesh.scale.setScalar(jitter);
        beadMesh.rotation.set(
            (rand() - 0.5) * 0.08,
            a + Math.PI * 0.5,
            Math.PI * 0.5 + (rand() - 0.5) * 0.07
        );
        animGroup.add(beadMesh);

        if (isCardinal) {
            for (const sgn of [-1, 1]) {
                const sa = a + sgn * (L.rBead * 1.02) / L.rLoop;
                const sp = makeMesh(`cardinal_spacer_${i + 1}_${sgn > 0 ? 'a' : 'b'}`, spacerGeo, matBrass);
                sp.position.set(Math.sin(sa) * L.rLoop, L.beadY, Math.cos(sa) * L.rLoop);
                sp.rotation.set(0, sa + Math.PI * 0.5, Math.PI * 0.5);
                animGroup.add(sp);
            }
        }
    }
    beadGeo.dispose();
    spacerGeo.dispose();

    const guruGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rGuru * 0.92], [L.rGuru * 0.44, -L.rGuru * 0.92],
        [L.rGuru * 0.90, -L.rGuru * 0.58], [L.rGuru, 0],
        [L.rGuru * 0.90, L.rGuru * 0.58], [L.rGuru * 0.44, L.rGuru * 0.92],
        [0, L.rGuru * 0.92]
    ], 16));
    const guruMesh = makeMesh('guru_bead_main', guruGeo, matWood);
    guruMesh.position.set(0, L.guruY, L.rLoop);
    animGroup.add(markNamedPart(guruMesh));
    guruGeo.dispose();

    const guruCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rGuru * 0.72, -0.006 * S], [L.rGuru * 0.80, 0],
        [L.rGuru * 0.72, 0.006 * S], [0, 0.006 * S]
    ], 14));
    for (const [tag, dx] of [['l', -1], ['r', 1]]) {
        const col = makeMesh(`guru_side_collar_${tag}`, guruCollarGeo, matBrass);
        col.position.set(dx * L.rGuru * 0.94, L.guruY, L.rLoop - 0.003 * S);
        col.rotation.z = Math.PI * 0.5;
        animGroup.add(col);
    }
    guruCollarGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S], [L.rGuru * 0.60, -0.005 * S], [L.rGuru * 0.64, 0.002 * S],
        [L.rGuru * 0.56, 0.006 * S], [0, 0.006 * S]
    ], 14));
    const bezelMesh = makeMesh('guru_medallion_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, L.guruY + L.rGuru * 0.10, L.rLoop + L.rGuru * 0.96);
    bezelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();
    mountSurfaceDecal('guru_lotus_decal', bezelMesh, matLotusDecal, [L.rGuru * 1.02, L.rGuru * 1.02], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.guruY + L.rGuru * 0.98, L.rLoop], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.7 }
    });
    const coreSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rGuru * 0.42, -0.008 * S], [L.rGuru * 0.48, 0.004 * S], [0, 0.004 * S]
    ], 12));
    corePivot.add(makeMesh('guru_core_seat', coreSeatGeo, matBrass));
    coreSeatGeo.dispose();
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGuru * 0.36, 0)));
    const coreMesh = makeMesh('guru_talisman_core', coreGeo, matGem);
    coreMesh.position.set(0, L.rGuru * 0.34, 0);
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    if (hasSilkTassel) {
        const zNeck = L.rLoop + L.rGuru * 0.96;
        const yNeck = hasDisplayCushion ? L.cushionTopY + 0.016 * S : 0.022 * S;

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        const knotMesh = makeMesh('tassel_mystic_knot', knotGeo, matCord);
        knotMesh.position.set(0, yNeck + 0.004 * S, zNeck + 0.016 * S);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.015 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
        ], 14));
        const bellMesh = makeMesh('tassel_brass_bell', bellGeo, matBrass);
        bellMesh.position.set(0, yNeck + 0.002 * S, zNeck + 0.026 * S);
        bellMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(markNamedPart(bellMesh));
        bellGeo.dispose();

        const yFloor = hasDisplayCushion ? 0.018 * S : 0.014 * S;
        const zStart = zNeck + 0.048 * S;
        const tasselPts = [
            [0, yNeck, zStart],
            [0.008 * S, Math.max(yFloor, yNeck - 0.018 * S), zStart + 0.042 * S],
            [0.018 * S, Math.max(yFloor, yFloor + 0.004 * S), zStart + 0.092 * S],
            [0.010 * S, yFloor, zStart + 0.138 * S]
        ];
        const tasselRadii = [0.014 * S, 0.018 * S, 0.022 * S, 0.016 * S];
        const tasselRig = makeSkinnedTube('bead_silk_tassel', tasselPts, tasselRadii, matSilk, {
            boneCount: 3, bonePrefix: 'tassel', parent: animGroup,
            tubularSeg: 16, radialSeg: 10, profile: 'ribbon', aspect: 0.65, normalHint: [0, 1, 0]
        });
        if (tasselRig && tasselRig.bones && tasselRig.bones[0]) {
            registerJoint(tasselRig.bones[0], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'y', 'z'], limitsDeg: { x: [-16, 26], y: [-24, 24], z: [-16, 16] }
            });
        }

        const miniBeadGeo = makeLatheProfile([
            [0, -0.010 * S], [0.010 * S, -0.006 * S], [0.012 * S, 0],
            [0.010 * S, 0.006 * S], [0, 0.010 * S]
        ], 10);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const cPts = [
                [sgn * 0.006 * S, yNeck + 0.002 * S, zNeck + 0.018 * S],
                [sgn * 0.028 * S, Math.max(yFloor, yNeck - 0.008 * S), zNeck + 0.040 * S],
                [sgn * 0.044 * S, Math.max(yFloor, yNeck - 0.014 * S), zNeck + 0.062 * S]
            ];
            const cGeo = makeTaperedTube(cPts, 0.0035 * S, 8, 6);
            animGroup.add(makeMesh(`tassel_counter_cord_${side}`, cGeo, matCord));
            cGeo.dispose();

            const mb = makeMesh(`tassel_counter_bead_${side}`, miniBeadGeo, matBrass);
            mb.position.set(sgn * 0.046 * S, Math.max(yFloor, yNeck - 0.014 * S), zNeck + 0.064 * S);
            animGroup.add(mb);
        }
        miniBeadGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.beadY + 0.02 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sandalwood_beads', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}