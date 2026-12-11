// Asset: bagpipes_tartan | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Tartan Great Highland Bagpipes with 3 drones, chanter, blowpipe, silk cords & concert display stand

export const meta = {
    id: 'bagpipes_tartan',
    name: 'Tartan Great Highland Bagpipes',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.46, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'tartan_cloth', 'display_stand'],
    sceneTags: ['bagpipes', 'tartan', 'scottish', 'highland', 'music', 'instrument', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_stewart', options: ['royal_stewart', 'black_watch', 'macgregor_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        droneHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasDroneRibbons: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Stewart Concert', values: { colorway: 'royal_stewart', accentColor: '', droneHeight: 1.0, hasDroneRibbons: true, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Black Watch Plinth', values: { colorway: 'black_watch', accentColor: '', droneHeight: 0.85, hasDroneRibbons: false, hasDisplayStand: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'MacGregor Grand Stage', values: { colorway: 'macgregor_gold', accentColor: '', droneHeight: 1.15, hasDroneRibbons: true, hasDisplayStand: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Highland Night Stage', values: { colorway: 'royal_stewart', accentColor: '#FF9E2C', droneHeight: 1.05, hasDroneRibbons: true, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Black Watch Parade', values: { colorway: 'black_watch', accentColor: '#FFD166', droneHeight: 1.0, hasDroneRibbons: true, hasDisplayStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['highland_snare_drum', 'concert_music_stand', 'celtic_harp_gilded', 'stage_monitor_wedge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_stewart', 'black_watch', 'macgregor_gold'], 'royal_stewart');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const droneHeight = clamp(options.droneHeight, 0.85, 1.18, 1.0);
    const hasDroneRibbons = options.hasDroneRibbons !== undefined ? Boolean(options.hasDroneRibbons) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, droneHeight, hasDroneRibbons, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_stewart: {
            tartanBase: '#B52232', tartanBandA: '#1E4D36', tartanBandB: '#1E2D52', tartanLineA: '#E8C050', tartanLineB: '#F4F2EA',
            blackwood: '#232026', metal: '#C6D0DA', ivory: '#F2E7D0', cord: '#B82636', tassel: '#D8A648',
            standWood: '#8A5A32', velvet: '#5E1B24', glow: '#FF9E2C', title: 'ROYAL STEWART'
        },
        black_watch: {
            tartanBase: '#1E3852', tartanBandA: '#1E5238', tartanBandB: '#151A22', tartanLineA: '#2C6E4E', tartanLineB: '#D4A84C',
            blackwood: '#3A211C', metal: '#D4A24C', ivory: '#EFE5CC', cord: '#22593E', tassel: '#D4A24C',
            standWood: '#6E4627', velvet: '#1A3447', glow: '#FFD166', title: 'BLACK WATCH'
        },
        macgregor_gold: {
            tartanBase: '#C78A28', tartanBandA: '#A62430', tartanBandB: '#262A30', tartanLineA: '#F5E8C8', tartanLineB: '#2A593C',
            blackwood: '#252328', metal: '#D4A24C', ivory: '#F5ECD8', cord: '#A62430', tassel: '#E4B854',
            standWood: '#5E3B22', velvet: '#4A1E24', glow: '#FF9E2C', title: 'MACGREGOR GOLD'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_stewart;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        droneScale: droneHeight,
        hasDroneRibbons: hasDroneRibbons ? 1 : 0,
        hasDisplayStand: hasDisplayStand ? 1 : 0,
        baseH: (hasDisplayStand ? 0.048 : 0.056) * S,
        baseW: (hasDisplayStand ? 0.44 : 0.48) * S,
        baseD: (hasDisplayStand ? 0.34 : 0.36) * S,
        bagCenterY: (hasDisplayStand ? 0.34 : 0.195) * S,
        bagHalfSpanX: 0.19 * S,
        rBagMidX: 0.105 * S,
        rBagMidY: 0.125 * S,
        bassLen: 0.64 * droneHeight * S,
        tenorLen: 0.48 * droneHeight * S,
        blowLen: 0.24 * S,
        chanterLen: 0.36 * S,
        rStock: 0.019 * S,
        rDroneShaft: 0.0125 * S,
        rDroneBell: 0.024 * S,
        rCord: 0.0055 * S
    });

    const matTartanBag = makeCanvasDecal('mat_bagpipes_tartan', (ctx, w, h) => {
        ctx.fillStyle = pal.tartanBase;
        ctx.fillRect(0, 0, w, h);
        const drawStripes = (horizontal) => {
            const drawBand = (pos, size, color, alpha) => {
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.fillStyle = color;
                if (horizontal) ctx.fillRect(0, pos, w, size);
                else ctx.fillRect(pos, 0, size, h);
                ctx.restore();
            };
            const unit = w / 2;
            for (let k = 0; k < 2; k++) {
                const o = k * unit;
                drawBand(o + unit * 0.14, unit * 0.18, pal.tartanBandA, 0.72);
                drawBand(o + unit * 0.54, unit * 0.16, pal.tartanBandB, 0.76);
                drawBand(o + unit * 0.21, unit * 0.032, pal.tartanLineA, 0.92);
                drawBand(o + unit * 0.60, unit * 0.026, pal.tartanLineB, 0.88);
                drawBand(o + unit * 0.84, unit * 0.024, pal.tartanBandB, 0.80);
                drawBand(o + unit * 0.89, unit * 0.018, pal.tartanLineA, 0.90);
            }
        };
        drawStripes(false);
        drawStripes(true);
        ctx.save();
        ctx.strokeStyle = 'rgba(0,0,0,0.14)';
        ctx.lineWidth = 2;
        for (let i = -h; i < w + h; i += 8) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + h, h);
            ctx.stroke();
        }
        ctx.restore();
    }, {
        width: 512, height: 512,
        roughness: 0.86, metalness: 0.02,
        transparent: false, polygonOffset: false
    });
    if (matTartanBag.map) {
        matTartanBag.map.wrapS = THREE.RepeatWrapping;
        matTartanBag.map.wrapT = THREE.RepeatWrapping;
        matTartanBag.map.repeat.set(2.5, 2.0);
    }

    const matBlackwood = makeMat('mat_bagpipes_blackwood', 'wood_natural', {
        color: pal.blackwood, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_bagpipes_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_bagpipes_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCord = makeMat('mat_bagpipes_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTassel = makeMat('mat_bagpipes_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.78, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matStandWood = makeMat('mat_bagpipes_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.70, metalness: 0.02, weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_bagpipes_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBoreDark = makeMat('mat_bagpipes_bore', 'primary_surface', {
        color: '#111216', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_bagpipes_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_stewart;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bagpipes_blackwood) matByName.mat_bagpipes_blackwood.color.set(p.blackwood);
        if (matByName.mat_bagpipes_metal) matByName.mat_bagpipes_metal.color.set(p.metal);
        if (matByName.mat_bagpipes_ivory) matByName.mat_bagpipes_ivory.color.set(p.ivory);
        if (matByName.mat_bagpipes_cord) matByName.mat_bagpipes_cord.color.set(p.cord);
        if (matByName.mat_bagpipes_tassel) matByName.mat_bagpipes_tassel.color.set(p.tassel);
        if (matByName.mat_bagpipes_stand_wood) matByName.mat_bagpipes_stand_wood.color.set(p.standWood);
        if (matByName.mat_bagpipes_velvet) matByName.mat_bagpipes_velvet.color.set(p.velvet);
        if (matByName.mat_bagpipes_glow) {
            matByName.mat_bagpipes_glow.color.set(g);
            setDayEmissive(matByName.mat_bagpipes_glow, g, 0.18);
            setNightEmissive(matByName.mat_bagpipes_glow, g, 1.45);
        }
    });

    const segLathe = lodSeg(14, 10);

    // 1. Sculpted Tartan Sheepskin Bag (Lofted organic teardrop with woven plaid UVs)
    const bagPath = [
        [0.18 * S, L.bagCenterY + 0.015 * S, -0.045 * S],
        [0.10 * S, L.bagCenterY - 0.025 * S, -0.015 * S],
        [0.0, L.bagCenterY - 0.028 * S, 0.015 * S],
        [-0.10 * S, L.bagCenterY + 0.005 * S, 0.032 * S],
        [-0.19 * S, L.bagCenterY + 0.042 * S, 0.042 * S]
    ];
    const bagStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.005 * S, scaleY: 0.005 * S },
        { t: 0.10, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.088 * S },
        { t: 0.30, profile: 'circle', scaleX: L.rBagMidX, scaleY: L.rBagMidY },
        { t: 0.56, profile: 'circle', scaleX: 0.098 * S, scaleY: 0.114 * S },
        { t: 0.78, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.078 * S },
        { t: 0.94, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.038 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.006 * S }
    ];
    const bagGeo = makeLoftSurface(bagPath, bagStations, {
        tubularSeg: lodSeg(22, 14), radialSeg: lodSeg(18, 12),
        normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const bagMesh = markNamedPart(makeMesh('bag_tartan_body', bagGeo, matTartanBag));
    animGroup.add(bagMesh);

    // Braided piping & gold trim welt along the lower belly and rear spine for 4-view textile detail
    const bellySeamPts = [
        [0.17 * S, L.bagCenterY - 0.01 * S, -0.04 * S],
        [0.09 * S, L.bagCenterY - 0.142 * S, -0.01 * S],
        [-0.01 * S, L.bagCenterY - 0.135 * S, 0.018 * S],
        [-0.105 * S, L.bagCenterY - 0.072 * S, 0.035 * S],
        [-0.175 * S, L.bagCenterY + 0.015 * S, 0.042 * S]
    ];
    const bellyPiping = makeMesh('bag_belly_piping', makeTaperedTube(bellySeamPts, 0.0075 * S, lodSeg(18, 10), 8), matTassel);
    const backWeltPts = [
        [0.155 * S, L.bagCenterY + 0.03 * S, -0.095 * S],
        [0.06 * S, L.bagCenterY + 0.01 * S, -0.112 * S],
        [-0.04 * S, L.bagCenterY + 0.02 * S, -0.075 * S],
        [-0.14 * S, L.bagCenterY + 0.04 * S, -0.018 * S]
    ];
    const backWelt = makeMesh('bag_back_seam_welt', makeTaperedTube(backWeltPts, 0.006 * S, lodSeg(14, 8), 8), matCord);
    animGroup.add(bellyPiping, backWelt);

    // 2. Helper inside buildAsset to build a turned Highland stock + ferrule + ivory mount + drone assembly
    const buildDroneAssembly = (tag, anchorPos, rotXYZ, totalLen, isBass) => {
        const grp = new THREE.Group();
        grp.name = `drone_${tag}_group`;
        grp.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
        grp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);

        const stockH = 0.095 * S;
        const rStk = L.rStock;
        const stockGeo = makeLatheProfile([
            [0, -0.028 * S],
            [rStk * 1.08, -0.028 * S],
            [rStk * 1.15, 0.012 * S],
            [rStk * 0.96, 0.048 * S],
            [rStk * 1.05, stockH - 0.018 * S],
            [rStk * 0.92, stockH],
            [0, stockH]
        ], segLathe);
        const stockMesh = markNamedPart(makeMesh(`drone_${tag}_stock`, stockGeo, matBlackwood));

        const tieCollarGeo = makeLatheProfile([
            [0, -0.006 * S],
            [rStk * 1.28, -0.006 * S],
            [rStk * 1.34, 0.010 * S],
            [rStk * 1.24, 0.026 * S],
            [0, 0.026 * S]
        ], segLathe);
        const tieCollar = makeMesh(`drone_${tag}_collar`, tieCollarGeo, matCord);

        const stockFerGeo = makeLatheProfile([
            [0, stockH - 0.022 * S],
            [rStk * 1.12, stockH - 0.022 * S],
            [rStk * 1.14, stockH - 0.002 * S],
            [0, stockH - 0.002 * S]
        ], segLathe);
        const stockFer = makeMesh(`drone_${tag}_stock_ferrule`, stockFerGeo, matMetal);

        const rSh = L.rDroneShaft * (isBass ? 1.12 : 1.0);
        const rBell = L.rDroneBell * (isBass ? 1.16 : 1.0);
        const y0 = stockH - 0.012 * S;
        const yBellStart = totalLen - 0.095 * S;
        const shaftPairs = [
            [0, y0],
            [rSh, y0],
            [rSh * 0.96, y0 + totalLen * 0.34],
            [rSh * 1.22, y0 + totalLen * 0.38],
            [rSh * 1.06, y0 + totalLen * 0.42]
        ];
        if (isBass) {
            shaftPairs.push(
                [rSh * 1.02, y0 + totalLen * 0.64],
                [rSh * 1.26, y0 + totalLen * 0.68],
                [rSh * 1.08, y0 + totalLen * 0.72]
            );
        }
        shaftPairs.push(
            [rSh * 1.05, yBellStart],
            [rBell * 0.92, totalLen - 0.048 * S],
            [rBell * 1.04, totalLen - 0.014 * S],
            [rBell * 0.96, totalLen],
            [rBell * 0.46, totalLen],
            [rBell * 0.40, totalLen - 0.024 * S],
            [0, totalLen - 0.024 * S]
        );
        const shaftGeo = makeLatheProfile(shaftPairs, segLathe);
        const shaftMesh = markNamedPart(makeMesh(`drone_${tag}_shaft`, shaftGeo, matBlackwood));

        // Projecting ivory mounts & silver ferrules along tuning slides + bell bush
        const mountYList = isBass
            ? [y0 + totalLen * 0.38, y0 + totalLen * 0.68, totalLen - 0.056 * S]
            : [y0 + totalLen * 0.38, totalLen - 0.056 * S];
        mountYList.forEach((my, idx) => {
            const isTopBell = idx === mountYList.length - 1;
            const rMount = isTopBell ? rBell * 1.14 : rSh * 1.48;
            const hMount = isTopBell ? 0.024 * S : 0.018 * S;
            const ivoryGeo = makeLatheProfile([
                [0, my - hMount * 0.5],
                [rMount * 0.88, my - hMount * 0.5],
                [rMount, my],
                [rMount * 0.88, my + hMount * 0.5],
                [0, my + hMount * 0.5]
            ], segLathe);
            const ivoryMesh = makeMesh(`drone_${tag}_ivory_${idx}`, ivoryGeo, matIvory);
            grp.add(ivoryMesh);
            ivoryGeo.dispose();
        });

        const bellCapGeo = makeLatheProfile([
            [0, totalLen - 0.018 * S],
            [rBell * 1.08, totalLen - 0.018 * S],
            [rBell * 1.10, totalLen + 0.002 * S],
            [rBell * 0.52, totalLen + 0.002 * S],
            [rBell * 0.46, totalLen - 0.012 * S],
            [0, totalLen - 0.012 * S]
        ], segLathe);
        const bellCap = makeMesh(`drone_${tag}_bell_ring`, bellCapGeo, matMetal);

        const boreCapGeo = makeLatheProfile([
            [0, totalLen - 0.015 * S],
            [rBell * 0.44, totalLen - 0.015 * S],
            [rBell * 0.44, totalLen - 0.003 * S],
            [0, totalLen - 0.003 * S]
        ], 10);
        const boreCap = makeMesh(`drone_${tag}_bore`, boreCapGeo, matBoreDark, false);

        grp.add(stockMesh, tieCollar, stockFer, shaftMesh, bellCap, boreCap);
        stockGeo.dispose(); tieCollarGeo.dispose(); stockFerGeo.dispose();
        shaftGeo.dispose(); bellCapGeo.dispose(); boreCapGeo.dispose();

        animGroup.add(grp);
        grp.updateMatrixWorld(true);
        const midPt = new THREE.Vector3(0, totalLen * 0.56, 0).applyMatrix4(grp.matrixWorld);
        const topPt = new THREE.Vector3(0, totalLen, 0).applyMatrix4(grp.matrixWorld);
        return { grp, midWorld: [midPt.x, midPt.y, midPt.z], topWorld: [topPt.x, topPt.y, topPt.z] };
    };

    const bassDrone = buildDroneAssembly(
        'bass',
        [0.095 * S, L.bagCenterY + 0.088 * S, -0.055 * S],
        [-0.22, 0.08, -0.32],
        L.bassLen,
        true
    );
    const tenorOuter = buildDroneAssembly(
        'tenor_outer',
        [0.032 * S, L.bagCenterY + 0.094 * S, -0.032 * S],
        [-0.14, 0.04, -0.14],
        L.tenorLen,
        false
    );
    const tenorInner = buildDroneAssembly(
        'tenor_inner',
        [-0.032 * S, L.bagCenterY + 0.092 * S, -0.008 * S],
        [-0.06, -0.04, 0.04],
        L.tenorLen * 0.96,
        false
    );

    // 3. Blowpipe (angled forward-up-right from bag shoulder)
    const blowGrp = new THREE.Group();
    blowGrp.name = 'blowpipe_group';
    blowGrp.position.set(0.11 * S, L.bagCenterY + 0.052 * S, 0.042 * S);
    blowGrp.rotation.set(0.68, 0.18, -0.44);
    const blowGeo = makeLatheProfile([
        [0, -0.025 * S],
        [0.017 * S, -0.025 * S],
        [0.018 * S, 0.035 * S],
        [0.013 * S, 0.052 * S],
        [0.011 * S, L.blowLen * 0.78],
        [0.014 * S, L.blowLen * 0.84],
        [0.009 * S, L.blowLen],
        [0, L.blowLen]
    ], segLathe);
    const blowMesh = markNamedPart(makeMesh('blowpipe_shaft', blowGeo, matBlackwood));
    const blowFerGeo = makeLatheProfile([
        [0, 0.032 * S], [0.0195 * S, 0.032 * S], [0.0195 * S, 0.054 * S], [0, 0.054 * S]
    ], segLathe);
    const blowFer = makeMesh('blowpipe_ferrule', blowFerGeo, matMetal);
    const blowMouthGeo = makeLatheProfile([
        [0, L.blowLen * 0.80],
        [0.0155 * S, L.blowLen * 0.83],
        [0.0115 * S, L.blowLen * 0.98],
        [0.006 * S, L.blowLen + 0.014 * S],
        [0, L.blowLen + 0.014 * S]
    ], segLathe);
    const blowMouth = makeMesh('blowpipe_mouthpiece', blowMouthGeo, matIvory);
    blowGrp.add(blowMesh, blowFer, blowMouth);
    blowGeo.dispose(); blowFerGeo.dispose(); blowMouthGeo.dispose();
    animGroup.add(blowGrp);

    // 4. Melody Chanter (angled downward-forward from front-left bag neck, with 8 finger holes & silver sole)
    const chanterGrp = new THREE.Group();
    chanterGrp.name = 'chanter_group';
    chanterGrp.position.set(-0.165 * S, L.bagCenterY + 0.035 * S, 0.044 * S);
    chanterGrp.rotation.set(0.42, -0.15, 2.52);
    const chanterGeo = makeLatheProfile([
        [0, -0.026 * S],
        [0.021 * S, -0.026 * S],
        [0.022 * S, 0.045 * S],
        [0.0135 * S, 0.058 * S],
        [0.0125 * S, 0.14 * S],
        [0.0165 * S, L.chanterLen - 0.045 * S],
        [0.026 * S, L.chanterLen - 0.008 * S],
        [0.025 * S, L.chanterLen],
        [0.011 * S, L.chanterLen],
        [0.009 * S, L.chanterLen - 0.022 * S],
        [0, L.chanterLen - 0.022 * S]
    ], segLathe);
    const chanterMesh = markNamedPart(makeMesh('chanter_body', chanterGeo, matBlackwood));
    const chanterCollarGeo = makeLatheProfile([
        [0, -0.005 * S], [0.026 * S, -0.005 * S], [0.027 * S, 0.022 * S], [0, 0.022 * S]
    ], segLathe);
    const chanterCollar = makeMesh('chanter_stock_collar', chanterCollarGeo, matCord);
    const chanterFerGeo = makeLatheProfile([
        [0, 0.030 * S], [0.0235 * S, 0.030 * S], [0.0235 * S, 0.050 * S], [0, 0.050 * S]
    ], segLathe);
    const chanterFer = makeMesh('chanter_ferrule', chanterFerGeo, matMetal);
    const chanterSoleGeo = makeLatheProfile([
        [0, L.chanterLen - 0.014 * S],
        [0.0275 * S, L.chanterLen - 0.014 * S],
        [0.0275 * S, L.chanterLen + 0.002 * S],
        [0.013 * S, L.chanterLen + 0.002 * S],
        [0, L.chanterLen - 0.008 * S]
    ], segLathe);
    const chanterSole = makeMesh('chanter_sole_ring', chanterSoleGeo, matIvory);
    chanterGrp.add(chanterMesh, chanterCollar, chanterFer, chanterSole);

    // 7 front finger holes + 1 rear thumb hole
    const holeRingGeo = makeLatheProfile([
        [0, 0], [0.0046 * S, 0], [0.0046 * S, 0.003 * S], [0, 0.003 * S]
    ], 8);
    for (let i = 0; i < 7; i++) {
        const hy = 0.095 * S + i * 0.031 * S;
        const rAtH = (0.0125 + (i / 7) * 0.0042) * S;
        const hole = makeMesh(`chanter_hole_${i}`, holeRingGeo, matBoreDark, false);
        hole.position.set(0, hy, rAtH - 0.0012 * S);
        hole.rotation.x = Math.PI * 0.5;
        chanterGrp.add(hole);
    }
    const thumbHole = makeMesh('chanter_thumb_hole', holeRingGeo, matBoreDark, false);
    thumbHole.position.set(0, 0.088 * S, -0.0118 * S);
    thumbHole.rotation.x = -Math.PI * 0.5;
    chanterGrp.add(thumbHole);

    chanterGeo.dispose(); chanterCollarGeo.dispose(); chanterFerGeo.dispose();
    chanterSoleGeo.dispose(); holeRingGeo.dispose();
    animGroup.add(chanterGrp);

    // 5. Braided Silk Drone Cords, Tassels & Ceremonial Thistle Banner (structure knob)
    if (hasDroneRibbons) {
        const cordPts = [
            bassDrone.midWorld,
            [
                (bassDrone.midWorld[0] + tenorOuter.midWorld[0]) * 0.5,
                Math.min(bassDrone.midWorld[1], tenorOuter.midWorld[1]) - 0.055 * S,
                (bassDrone.midWorld[2] + tenorOuter.midWorld[2]) * 0.5 + 0.018 * S
            ],
            tenorOuter.midWorld,
            [
                (tenorOuter.midWorld[0] + tenorInner.midWorld[0]) * 0.5,
                Math.min(tenorOuter.midWorld[1], tenorInner.midWorld[1]) - 0.052 * S,
                (tenorOuter.midWorld[2] + tenorInner.midWorld[2]) * 0.5 + 0.022 * S
            ],
            tenorInner.midWorld
        ];
        const cordMesh = markNamedPart(makeMesh('drone_silk_cord', makeTaperedTube(cordPts, L.rCord, lodSeg(20, 12), 8), matCord));
        animGroup.add(cordMesh);

        const tasselGeo = makeLatheProfile([
            [0, 0.022 * S],
            [0.011 * S, 0.016 * S],
            [0.008 * S, 0.004 * S],
            [0.017 * S, -0.052 * S],
            [0.014 * S, -0.058 * S],
            [0, -0.056 * S]
        ], 10);
        const knotPositions = [cordPts[1], cordPts[3]];
        knotPositions.forEach((kp, idx) => {
            const dropCord = makeStrutBetween(`tassel_drop_${idx}`, kp, [kp[0], kp[1] - 0.042 * S, kp[2]], 0.0042 * S, matCord, { parent: animGroup, embed: 0.008 * S });
            const tassel = makeMesh(`drone_tassel_${idx}`, tasselGeo, matTassel);
            tassel.position.set(kp[0], kp[1] - 0.048 * S, kp[2]);
            animGroup.add(tassel);
            void dropCord;
        });
        tasselGeo.dispose();

        // Ceremonial Highland Pipe Banner hanging from Bass Drone
        const bx = bassDrone.midWorld[0] + 0.01 * S;
        const by = bassDrone.midWorld[1] - 0.018 * S;
        const bz = bassDrone.midWorld[2] + 0.015 * S;
        const bannerRod = makeStrutBetween(
            'banner_crossbar',
            [bx - 0.058 * S, by, bz],
            [bx + 0.058 * S, by, bz],
            0.0045 * S,
            matMetal,
            { parent: animGroup, embed: 0.004 * S }
        );
        void bannerRod;
        const bannerGeo = makeSubdividedSheet(0.11 * S, 0.145 * S, 0.005 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
            curveZ: 0.014 * S, pleatAmp: 0.004 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('drone_ceremonial_banner', bannerGeo, matTartanBag));
        bannerMesh.position.set(bx, by, bz);
        animGroup.add(bannerMesh);

        const bannerFringe = makeMesh('banner_gold_fringe', makeRoundedBox(0.104 * S, 0.014 * S, 0.009 * S, 0.003 * S, 1, 2.5), matTassel);
        bannerFringe.position.set(bx, by - 0.145 * S, bz + 0.014 * S);
        animGroup.add(bannerFringe);

        const crestDecalMat = makeCanvasDecal('mat_thistle_crest', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = pal.tassel;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pal.velvet;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = pal.tassel;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.moveTo(w * 0.28, h * 0.28); ctx.lineTo(w * 0.72, h * 0.72);
            ctx.moveTo(w * 0.72, h * 0.28); ctx.lineTo(w * 0.28, h * 0.72);
            ctx.stroke();
            ctx.fillStyle = '#F7F1E1';
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
            ctx.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.22 });
        mountSurfaceDecal('banner_thistle_emblem', bannerMesh, crestDecalMat, [0.068 * S, 0.068 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    // 6. Display Stand vs. Low Highland Presentation Plinth (structure knob; zero floating in both states)
    const standGroup = new THREE.Group();
    standGroup.name = 'stand_assembly';
    animGroup.add(standGroup);

    const plaqueDecalMat = makeCanvasDecal('mat_plaque_label', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.tassel;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7E7BE';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGHLAND PIPES', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = pal.tassel;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(pal.title, w * 0.5, h * 0.72, w - 44);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.42, transparent: false });

    if (hasDisplayStand) {
        const baseDeck = markNamedPart(makeMesh(
            'stand_oak_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, 2.5)),
            matStandWood
        ));
        baseDeck.position.set(0, L.baseH * 0.5 + 0.012 * S, 0);
        standGroup.add(baseDeck);

        const baseTrim = makeMesh(
            'stand_brass_rim',
            makeRoundedBox(L.baseW - 0.032 * S, 0.014 * S, L.baseD - 0.032 * S, 0.006 * S, 2, 2.5),
            matMetal
        );
        baseTrim.position.set(0, L.baseH + 0.016 * S, 0);
        standGroup.add(baseTrim);

        // 4 turned brass-ferrule feet grounding the plinth cleanly at y = 0
        const footGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.014 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.baseW * 0.39), 0, sz * (L.baseD * 0.36));
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Turned oak center pedestal column + localized night-stage glow ring
        const colH = L.bagCenterY - 0.135 * S - L.baseH;
        const colGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0],
            [0.044 * S, colH * 0.18],
            [0.028 * S, colH * 0.48],
            [0.036 * S, colH * 0.72],
            [0.032 * S, colH + 0.018 * S],
            [0, colH + 0.018 * S]
        ], segLathe);
        const colMesh = markNamedPart(makeMesh('stand_center_column', colGeo, matStandWood));
        colMesh.position.set(0.01 * S, L.baseH + 0.01 * S, -0.01 * S);
        standGroup.add(colMesh);
        colGeo.dispose();

        const glowRingGeo = makeLatheProfile([
            [0, 0], [0.039 * S, 0], [0.041 * S, 0.008 * S], [0.039 * S, 0.016 * S], [0, 0.016 * S]
        ], segLathe);
        const glowRing = makeMesh('stand_stage_glow_ring', glowRingGeo, matGlow, false);
        glowRing.position.set(0.01 * S, L.baseH + 0.022 * S, -0.01 * S);
        standGroup.add(glowRing);
        glowRingGeo.dispose();

        // Twin velvet-lined cradle arms securely cupping the tartan bag
        const cradleY = L.bagCenterY - 0.125 * S;
        const cradleBar = makeStrutBetween(
            'stand_cradle_yoke',
            [-0.125 * S, cradleY + 0.015 * S, 0.02 * S],
            [0.125 * S, cradleY - 0.005 * S, -0.025 * S],
            0.016 * S,
            matStandWood,
            { parent: standGroup, embed: 0.012 * S }
        );
        void cradleBar;

        const cradlePads = [
            { tag: 'l', pos: [-0.088 * S, L.bagCenterY - 0.095 * S, 0.024 * S], rot: [0.06, 0, -0.34] },
            { tag: 'r', pos: [0.088 * S, L.bagCenterY - 0.118 * S, -0.018 * S], rot: [-0.05, 0, 0.28] }
        ];
        cradlePads.forEach((cp) => {
            makeStrutBetween(
                `stand_cradle_arm_${cp.tag}`,
                [0.01 * S, cradleY - 0.015 * S, -0.01 * S],
                cp.pos,
                0.012 * S,
                matMetal,
                { parent: standGroup, embed: 0.014 * S }
            );
            const pad = makeMesh(`stand_velvet_pad_${cp.tag}`, makeRoundedBox(0.095 * S, 0.024 * S, 0.085 * S, 0.009 * S, 2, 2.4), matVelvet);
            pad.position.set(cp.pos[0], cp.pos[1], cp.pos[2]);
            pad.rotation.set(cp.rot[0], cp.rot[1], cp.rot[2]);
            standGroup.add(pad);
        });

        // Rear brass spine brace for back_34 structural authenticity
        makeStrutBetween(
            'stand_rear_brace',
            [0.02 * S, L.baseH + 0.02 * S, -L.baseD * 0.34],
            [0.04 * S, L.bagCenterY - 0.04 * S, -0.092 * S],
            0.009 * S,
            matMetal,
            { parent: standGroup, embed: 0.016 * S }
        );

        // Front brass plaque mounted cleanly on base plinth
        const plaqueFrame = markNamedPart(makeMesh('stand_front_plaque', makeRoundedBox(0.165 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal));
        mountOnBounds(plaqueFrame, baseDeck, '+z', 0.002 * S, [0, 0.002 * S, 0], standGroup);
        mountSurfaceDecal('stand_plaque_text', plaqueFrame, plaqueDecalMat, [0.148 * S, 0.042 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    } else {
        // Compact Highland velvet presentation plinth (bag rests directly in plush velvet cushion)
        const lowBase = markNamedPart(makeMesh(
            'plinth_oak_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, 2.5)),
            matStandWood
        ));
        lowBase.position.set(0, L.baseH * 0.5, 0);
        standGroup.add(lowBase);

        const cushion = markNamedPart(makeMesh(
            'plinth_velvet_cushion',
            makeRoundedBox(L.baseW - 0.06 * S, 0.046 * S, L.baseD - 0.06 * S, 0.020 * S, 2, 2.2),
            matVelvet
        ));
        cushion.position.set(0, L.baseH + 0.016 * S, 0);
        standGroup.add(cushion);

        // Corner brass studs + front jewel accent for nightMode
        const studGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.008 * S, 0.012 * S], [0, 0.012 * S]], 8);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matMetal);
                stud.position.set(sx * (L.baseW * 0.42), L.baseH - 0.002 * S, sz * (L.baseD * 0.40));
                standGroup.add(stud);
            }
        }
        studGeo.dispose();

        const plaqueFrame = markNamedPart(makeMesh('plinth_front_plaque', makeRoundedBox(0.16 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal));
        mountOnBounds(plaqueFrame, lowBase, '+z', 0.002 * S, [0, 0, 0], standGroup);
        mountSurfaceDecal('plinth_plaque_text', plaqueFrame, plaqueDecalMat, [0.144 * S, 0.036 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });

        const jewelGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.004 * S], [0.009 * S, 0.011 * S], [0, 0.012 * S]], 10);
        const jewel = makeMesh('plinth_accent_jewel', jewelGeo, matGlow, false);
        jewel.position.set(0, L.baseH + 0.036 * S, L.baseD * 0.36);
        standGroup.add(jewel);
        jewelGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('instrument_grip', animGroup, [0, L.bagCenterY, 0.02 * S], [0, 0, 0], { provides: 'prop_small' });
    addSocket('drone_top_vfx', animGroup, bassDrone.topWorld, [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([bagMesh, chanterGrp, blowGrp], { name: 'col_bagpipes_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([bassDrone.grp, tenorOuter.grp, tenorInner.grp], { name: 'col_bagpipes_drones', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(standGroup, { name: 'col_bagpipes_stand', type: 'box', parentNode: animGroup, layer: 'prop' });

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