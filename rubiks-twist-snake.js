// Asset: rubiks_twist_snake | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// 24-wedge articulated geometric twist puzzle snake with precision rotary detent hubs and collector showcase plinth.
export const meta = {
    id: 'rubiks_twist_snake',
    name: 'Twist Puzzle Snake',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'collector_puzzle', 'rotary_turntable'],
    sceneTags: ['puzzle', 'toy', 'geometric', 'retro', 'showcase', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red_white', options: ['classic_red_white', 'royal_cobalt', 'retro_rainbow', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poseMode: { type: 'select', group: 'structure', default: 'cobra', options: ['cobra', 'serpent_wave', 'prism_tower'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        wedgeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Red Cobra', values: { colorway: 'classic_red_white', accentColor: '', poseMode: 'cobra', hasPedestal: true, wedgeScale: 1.0, nightMode: false } },
        compact_min: { label: 'Cobalt Tabletop Wave', values: { colorway: 'royal_cobalt', accentColor: '', poseMode: 'serpent_wave', hasPedestal: false, wedgeScale: 0.85, nightMode: false } },
        grand_max: { label: 'Rainbow Helix Tower', values: { colorway: 'retro_rainbow', accentColor: '', poseMode: 'prism_tower', hasPedestal: true, wedgeScale: 1.15, nightMode: false } },
        night_or_state: { label: 'Obsidian Night Showcase', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', poseMode: 'cobra', hasPedestal: true, wedgeScale: 1.05, nightMode: true } },
        alt_silhouette: { label: 'Rainbow Tabletop Cobra', values: { colorway: 'retro_rainbow', accentColor: '', poseMode: 'cobra', hasPedestal: false, wedgeScale: 0.95, nightMode: false } }
    },
    relatedAssets: ['speed_puzzle_cube', 'wooden_burr_puzzle', 'newton_cradle_desk_toy', 'magnetic_gyro_top'],
    trademarkNotice: 'Inspired by classic 24-wedge geometric twist snake puzzles; no trademarked logos included.'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red_white', 'royal_cobalt', 'retro_rainbow', 'obsidian_gold'], 'classic_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poseMode = pick(options.poseMode, ['cobra', 'serpent_wave', 'prism_tower'], 'cobra');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const S = clamp(options.wedgeScale, 0.85, 1.2, 1.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, poseMode, hasPedestal, wedgeScale: S, nightMode });

    const PALETTES = {
        classic_red_white: {
            shellA: '#F4F6F9', shellB: '#C93B4B',
            tileA: '#E54858', tileB: '#FFFFFF', tileC: '#D63848', tileD: '#F0F4F8',
            metal: '#B8C4D0', plinth: '#262C36', glow: '#FF9E2C'
        },
        royal_cobalt: {
            shellA: '#F2F5FA', shellB: '#2F6FD6',
            tileA: '#3B82F6', tileB: '#EEF4FC', tileC: '#1E56B0', tileD: '#DCE8FA',
            metal: '#C4CFD9', plinth: '#232833', glow: '#00E5FF'
        },
        retro_rainbow: {
            shellA: '#F5F6F8', shellB: '#2E3440',
            tileA: '#E04850', tileB: '#F5B82E', tileC: '#3B9E62', tileD: '#2F74D6',
            metal: '#D4A24C', plinth: '#252932', glow: '#00E5FF'
        },
        obsidian_gold: {
            shellA: '#282D37', shellB: '#3A414E',
            tileA: '#D4A24C', tileB: '#485162', tileC: '#E5B85C', tileD: '#323845',
            metal: '#D4A24C', plinth: '#1B1F27', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const POSE_TWISTS = {
        cobra: [180, 180, 180, 0, 180, 180, 0, 180, 0, 90, -90, 180, 180, 180, -90, 180, 180, 180, 180, 0, 180, 0, 180],
        serpent_wave: [180, 180, 0, 180, 180, 90, 180, 180, -90, 0, 180, 180, 180, 90, 180, 180, -90, 180, 0, 90, 90, 180, 180],
        prism_tower: [90, -90, 90, 90, -90, 90, 90, -90, 90, 90, -90, 90, 90, -90, 90, 90, -90, 90, 90, -90, 90, 90, -90]
    };
    const twists = POSE_TWISTS[poseMode] || POSE_TWISTS.cobra;
    const wedgeA = (poseMode === 'prism_tower' ? 0.118 : poseMode === 'serpent_wave' ? 0.105 : 0.128) * S;

    const rootMat = new THREE.Matrix4().makeRotationX(-Math.PI * 0.5);
    const stepTranslate = new THREE.Matrix4().makeTranslation(-wedgeA * 0.5, wedgeA * 0.5, 0);
    const stepRotZ = new THREE.Matrix4().makeRotationZ(Math.PI * 0.5);
    const wedgeMatrices = [rootMat.clone()];
    for (let i = 0; i < 23; i++) {
        const twistRad = (twists[i] * Math.PI) / 180;
        const stepRotY = new THREE.Matrix4().makeRotationY(twistRad);
        const nextMat = wedgeMatrices[i].clone().multiply(stepTranslate).multiply(stepRotZ).multiply(stepRotY);
        wedgeMatrices.push(nextMat);
    }

    const samplePts = [
        new THREE.Vector3(-wedgeA * 0.5, 0, -wedgeA * 0.5),
        new THREE.Vector3(wedgeA * 0.5, 0, -wedgeA * 0.5),
        new THREE.Vector3(-wedgeA * 0.5, wedgeA, -wedgeA * 0.5),
        new THREE.Vector3(-wedgeA * 0.5, 0, wedgeA * 0.5),
        new THREE.Vector3(wedgeA * 0.5, 0, wedgeA * 0.5),
        new THREE.Vector3(-wedgeA * 0.5, wedgeA, wedgeA * 0.5)
    ];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
    const tmpV = new THREE.Vector3();
    for (let i = 0; i < wedgeMatrices.length; i++) {
        for (let k = 0; k < samplePts.length; k++) {
            tmpV.copy(samplePts[k]).applyMatrix4(wedgeMatrices[i]);
            if (tmpV.x < minX) minX = tmpV.x;
            if (tmpV.x > maxX) maxX = tmpV.x;
            if (tmpV.y < minY) minY = tmpV.y;
            if (tmpV.y > maxY) maxY = tmpV.y;
            if (tmpV.z < minZ) minZ = tmpV.z;
            if (tmpV.z > maxZ) maxZ = tmpV.z;
        }
    }

    const snakeSpanX = maxX - minX;
    const snakeSpanY = maxY - minY;
    const snakeSpanZ = maxZ - minZ;
    const snakeCenterX = (minX + maxX) * 0.5;
    const snakeCenterZ = (minZ + maxZ) * 0.5;

    const L = strictLayout({
        S,
        wedgeA,
        wedgeGap: 0.004 * S,
        bevelSize: 0.007 * S,
        rHub: wedgeA * 0.22,
        hubLen: 0.022 * S,
        snakeSpanX,
        snakeSpanY,
        snakeSpanZ,
        snakeCenterX,
        snakeCenterZ,
        snakeMinY: minY,
        plinthW: Math.max(0.68 * S, snakeSpanX + 0.18 * S),
        plinthD: Math.max(0.62 * S, snakeSpanZ + 0.18 * S),
        plinthH: 0.115 * S,
        platterH: 0.024 * S,
        rTurntable: Math.max(0.28 * S, Math.min(0.46 * S, Math.hypot(snakeSpanX, snakeSpanZ) * 0.52 + 0.03 * S)),
        plinthTopY: hasPedestal ? 0.139 * S : 0
    });

    const matShellA = makeMat('mat_wedge_a', 'primary_surface', {
        color: pal.shellA, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.22
    });
    const matShellB = makeMat('mat_wedge_b', 'primary_surface', {
        color: pal.shellB, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.60, hdrClearcoatRoughness: 0.20
    });
    const matTileA = makeMat('mat_tile_a', 'cloth_accent', {
        color: pal.tileA, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matTileB = makeMat('mat_tile_b', 'cloth_accent', {
        color: pal.tileB, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matTileC = makeMat('mat_tile_c', 'cloth_accent', {
        color: pal.tileC, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matTileD = makeMat('mat_tile_d', 'cloth_accent', {
        color: pal.tileD, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matMetal = makeMat('mat_joint_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wedge_a) matByName.mat_wedge_a.color.set(p.shellA);
        if (matByName.mat_wedge_b) matByName.mat_wedge_b.color.set(p.shellB);
        if (matByName.mat_tile_a) matByName.mat_tile_a.color.set(p.tileA);
        if (matByName.mat_tile_b) matByName.mat_tile_b.color.set(p.tileB);
        if (matByName.mat_tile_c) matByName.mat_tile_c.color.set(p.tileC);
        if (matByName.mat_tile_d) matByName.mat_tile_d.color.set(p.tileD);
        if (matByName.mat_joint_metal) matByName.mat_joint_metal.color.set(p.metal);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_accent_glow) {
            matByName.mat_accent_glow.color.set(g);
            setDayEmissive(matByName.mat_accent_glow, g, 0.28);
            setNightEmissive(matByName.mat_accent_glow, g, 1.45);
        }
    });

    let plinthGroup = null;
    if (hasPedestal) {
        plinthGroup = makeGroup('showcase_plinth_group');
        animGroup.add(plinthGroup);

        const plinthMesh = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        plinthGroup.add(plinthMesh);

        const trimBand = makeMesh(
            'plinth_glow_band',
            makeRoundedBox(L.plinthW * 0.94, 0.012 * S, L.plinthD * 0.94, 0.005 * S, 2, 2.5),
            matGlow,
            false
        );
        trimBand.position.set(0, L.plinthH - 0.018 * S, 0);
        plinthGroup.add(trimBand);

        const footGeo = makeRoundedBox(0.085 * S, 0.022 * S, 0.085 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.41), 0.011 * S, sz * (L.plinthD * 0.39));
                plinthGroup.add(foot);
            }
        }
        footGeo.dispose();

        const rearVent = makeMesh(
            'plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.52, 0.028 * S, 0.018 * S, 0.016 * S, 0.005 * S),
            matMetal
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
        plinthGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.28 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.009 * S, [0, -0.006 * S, 0], plinthGroup);

        const matPlaque = makeCanvasDecal('mat_snake_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121721';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FC';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TWIST-24 PRISM', w * 0.5, h * 0.38, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('24 WEDGES  |  90 DEG DETENT', w * 0.5, h * 0.72, w - 48);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.054 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthTopY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (hasPedestal) {
        const platterGeo = new THREE.CylinderGeometry(L.rTurntable, L.rTurntable * 1.04, L.platterH, 24);
        const platter = markNamedPart(makeMesh('turntable_platter', bakeConvexEdgeHighlight(platterGeo), matMetal));
        platter.position.set(0, -L.platterH * 0.5 + 0.002 * S, 0);
        corePivot.add(platter);
        platterGeo.dispose();

        const padGeo = new THREE.CylinderGeometry(L.rTurntable * 0.90, L.rTurntable * 0.92, 0.008 * S, 24);
        const pad = makeMesh('turntable_pad', padGeo, matPlinth);
        pad.position.set(0, 0.001 * S, 0);
        corePivot.add(pad);
        padGeo.dispose();
    }

    const snakeEmbed = hasPedestal ? 0.003 * S : 0;
    const snakeOffset = makeOffsetGroup(corePivot, 'snake_pose_offset', {
        pos: [-L.snakeCenterX, -L.snakeMinY - snakeEmbed, -L.snakeCenterZ],
        rot: [0, 0, 0]
    });

    const halfA = L.wedgeA * 0.5;
    const inset = L.wedgeGap * 0.5;
    const triPts = [
        [-halfA + inset, inset],
        [halfA - inset, inset],
        [-halfA + inset, L.wedgeA - inset]
    ];
    const wedgeDepth = L.wedgeA - L.wedgeGap - L.bevelSize * 2;
    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, wedgeDepth, L.bevelSize, {
        axis: 'z',
        cornerRadius: 0.008 * S,
        cornerSegments: 2,
        bevelDepth: L.bevelSize,
        bevelSegments: 2,
        smoothBevel: true
    }));

    const hypLen = L.wedgeA * Math.SQRT2;
    const tileW = hypLen * 0.72;
    const tileH = 0.009 * S;
    const tileD = L.wedgeA * 0.72;
    const tileGeo = makeRoundedBox(tileW, tileH, tileD, 0.003 * S, 2, 2.4);

    const hubGeo = new THREE.CylinderGeometry(L.rHub, L.rHub, L.hubLen, 8);
    const capPlateGeo = makeRoundedBox(L.wedgeA * 0.62, 0.010 * S, L.wedgeA * 0.62, 0.003 * S, 2, 2.4);
    const rDot = L.wedgeA * 0.14;
    const dotGeo = new THREE.CylinderGeometry(rDot, rDot, 0.008 * S, 10);

    const tileMats = [matTileA, matTileB, matTileC, matTileD];
    const tmpPos = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();
    const tmpScale = new THREE.Vector3();

    for (let i = 0; i < 24; i++) {
        wedgeMatrices[i].decompose(tmpPos, tmpQuat, tmpScale);

        const segGroup = makeGroup(`snake_wedge_${i + 1}_grp`);
        segGroup.position.copy(tmpPos);
        segGroup.quaternion.copy(tmpQuat);
        snakeOffset.add(segGroup);

        const isEven = i % 2 === 0;
        const bodyMat = isEven ? matShellA : matShellB;
        const wedgeMesh = makeMesh(`snake_wedge_${i + 1}`, wedgeGeo, bodyMat);
        if (i === 0 || i === 11 || i === 23) markNamedPart(wedgeMesh);
        segGroup.add(wedgeMesh);

        const tileMat = colorway === 'retro_rainbow' ? tileMats[i % 4] : (isEven ? matTileA : matTileB);
        const hypTile = makeMesh(`snake_tile_${i + 1}`, tileGeo, tileMat);
        hypTile.position.set(0.0025 * S, halfA + 0.0025 * S, 0);
        hypTile.rotation.z = -Math.PI * 0.25;
        segGroup.add(hypTile);

        if (i < 23) {
            const hub = makeMesh(`snake_joint_hub_${i + 1}`, hubGeo, matMetal);
            hub.position.set(-halfA, halfA, 0);
            hub.rotation.z = Math.PI * 0.5;
            segGroup.add(hub);
        }

        if (i === 0) {
            const startCap = markNamedPart(makeMesh('snake_tail_cap', capPlateGeo, matMetal));
            startCap.position.set(0, 0.001 * S, 0);
            segGroup.add(startCap);

            const tailDot = makeMesh('snake_tail_glow_dot', dotGeo, matGlow, false);
            tailDot.position.set(0, -0.003 * S, 0);
            segGroup.add(tailDot);
        }

        if (i === 23) {
            const headCap = markNamedPart(makeMesh('snake_head_cap', capPlateGeo, matMetal));
            headCap.position.set(-halfA - 0.001 * S, halfA, 0);
            headCap.rotation.z = Math.PI * 0.5;
            segGroup.add(headCap);

            const headDot = makeMesh('snake_head_glow_dot', dotGeo, matGlow, false);
            headDot.position.set(-halfA - 0.005 * S, halfA, 0);
            headDot.rotation.z = Math.PI * 0.5;
            segGroup.add(headDot);
        }
    }

    wedgeGeo.dispose();
    tileGeo.dispose();
    hubGeo.dispose();
    capPlateGeo.dispose();
    dotGeo.dispose();

    const totalTopY = L.plinthTopY + L.snakeSpanY;
    addSocket('label_anchor', animGroup, [0, totalTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(corePivot, { name: 'col_snake_sculpture', type: 'box', parentNode: corePivot, layer: 'prop' });
    if (plinthGroup) {
        addAutoCollider(plinthGroup, { name: 'col_showcase_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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