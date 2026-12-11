// Asset: siege_stake_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m defensive siege palisade with sharpened stakes, angled anti-cavalry spikes, rear buttresses, and optional war brazier.
export const meta = {
    id: 'siege_stake_fence',
    name: 'Siege Stake Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_barrier', 'tiling_fence'],
    sceneTags: ['siege', 'stake', 'fence', 'palisade', 'barricade', 'medieval', 'boundary', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_campaign', options: ['oak_campaign', 'charred_siege', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.3, max: 2.0, step: 0.1 },
        stakeCount: { type: 'integer', group: 'structure', default: 6, min: 5, max: 7, step: 1 },
        hasWarBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak Campaign Palisade', values: { colorway: 'oak_campaign', accentColor: '', wallHeight: 1.6, stakeCount: 6, hasWarBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Bare Stakes', values: { colorway: 'oak_campaign', accentColor: '', wallHeight: 1.3, stakeCount: 5, hasWarBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Charred Rampart', values: { colorway: 'charred_siege', accentColor: '', wallHeight: 2.0, stakeCount: 7, hasWarBrazier: true, nightMode: false } },
        night_or_state: { label: 'Night Siege Watch', values: { colorway: 'charred_siege', accentColor: '#FF9E2C', wallHeight: 1.7, stakeCount: 6, hasWarBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Nordic Timber Wall', values: { colorway: 'nordic_pine', accentColor: '#C93B4B', wallHeight: 1.8, stakeCount: 7, hasWarBrazier: false, nightMode: false } }
    },
    relatedAssets: ['siege_battering_ram', 'medieval_watchtower_post', 'spiked_barricade_gate', 'campaign_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_campaign', 'charred_siege', 'nordic_pine'], 'oak_campaign');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.3, 2.0, 1.6);
    const stakeCount = clampInt(options.stakeCount, 5, 7, 6);
    const hasWarBrazier = options.hasWarBrazier !== undefined ? Boolean(options.hasWarBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, stakeCount, hasWarBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_campaign: { wood: '#9C6B3F', darkWood: '#6E4726', tipWood: '#C69963', earth: '#6A5B4E', iron: '#3A414A', brass: '#D4A24C', rope: '#B89B72', heraldry: '#C93B4B', flame: '#FF9E2C' },
        charred_siege: { wood: '#5A4638', darkWood: '#3B2F28', tipWood: '#8A6C52', earth: '#524B47', iron: '#2F353D', brass: '#C48B3B', rope: '#8C7A62', heraldry: '#A63038', flame: '#FF8C24' },
        nordic_pine: { wood: '#B28452', darkWood: '#785636', tipWood: '#D8B484', earth: '#6B7278', iron: '#434C56', brass: '#D4A24C', rope: '#C5B08C', heraldry: '#2F6FD6', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_campaign;
    const flameHex = resolveHex(accentColor, pal.flame);
    const heraldryHex = resolveHex(accentColor, pal.heraldry);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        sillH: 0.14,
        sillD: 0.44,
        postX: 0.86,
        postW: 0.14,
        postH: wallHeight - 0.12,
        railLowY: 0.42,
        railHighY: wallHeight * 0.66,
        railH: 0.10,
        railD: 0.068,
        railZOff: 0.088,
        rStake: 0.068,
        rPike: 0.044,
        pikeLen: 0.94,
        buttressZ: -0.46,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matDarkWood = makeMat('mat_siege_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'bark', aoYRange: [0, L.wallH]
    });
    const matTipWood = makeMat('mat_siege_tip_wood', 'wood_natural', {
        color: pal.tipWood, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matEarth = makeMat('mat_siege_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_siege_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket'
    });
    const matFlame = makeMat('mat_siege_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_siege_shield_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.darkWood,
            primaryColor: heraldryHex,
            accentColor: pal.brass
        });
    }, { size: 256, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_campaign;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.darkWood);
        if (matByName.mat_siege_tip_wood) matByName.mat_siege_tip_wood.color.set(p.tipWood);
        if (matByName.mat_siege_earth) matByName.mat_siege_earth.color.set(p.earth);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_rope) matByName.mat_siege_rope.color.set(p.rope);
        if (matByName.mat_siege_flame) {
            matByName.mat_siege_flame.color.set(f);
            setDayEmissive(matByName.mat_siege_flame, f, 0.32);
            setNightEmissive(matByName.mat_siege_flame, f, 1.6);
        }
    });

    const sillGeo = makeRoundedBox(L.wallW, L.sillH, L.sillD, 0.022, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const sillMesh = markNamedPart(makeMesh('siege_earth_sill', sillGeo, matEarth));
    sillMesh.position.set(0, L.sillH * 0.5, 0.02);
    animGroup.add(sillMesh);

    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const [rTag, rY] of [['low', L.railLowY], ['high', L.railHighY]]) {
        for (const [sideTag, zSgn] of [['front', 1], ['rear', -1]]) {
            const rail = markNamedPart(makeMesh(`crossbeam_${rTag}_${sideTag}`, railGeo, matDarkWood));
            rail.position.set(0, rY, zSgn * L.railZOff);
            animGroup.add(rail);
        }
    }
    railGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.016, 2, L.smooth));
    const capGeo = makeBeveledExtrude([[-0.072, -0.072], [0.072, -0.072], [0.072, 0.072], [-0.072, 0.072]], 0.048, 0.014, { axis: 'y', cornerRadius: 0.014 });
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.064, L.postW + 0.024, 0.008, 1, 2.6));
    const cleatGeo = makeRoundedBox(0.14, 0.09, 0.18, 0.012, 1, L.smooth);
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`anchor_post_${tag}`, postGeo, matDarkWood));
        post.position.set(px, L.postH * 0.5 + 0.02, 0);
        animGroup.add(post);

        const cap = makeMesh(`anchor_post_cap_${tag}`, capGeo, matIron);
        cap.position.set(px, L.postH + 0.036, 0);
        animGroup.add(cap);

        for (const [ci, cy] of [[1, L.railLowY], [2, L.railHighY]]) {
            const collar = makeMesh(`post_iron_collar_${tag}_${ci}`, collarGeo, matIron);
            collar.position.set(px, cy, 0);
            animGroup.add(collar);

            const boltF = makeMesh(`post_bolt_f_${tag}_${ci}`, boltGeo, matBrass);
            boltF.position.set(px, cy, L.railZOff + L.railD * 0.5 + 0.006);
            const boltB = makeMesh(`post_bolt_b_${tag}_${ci}`, boltGeo, matBrass);
            boltB.position.set(px, cy, -(L.railZOff + L.railD * 0.5 + 0.006));
            animGroup.add(boltF, boltB);
        }

        const cleat = markNamedPart(makeMesh(`rear_cleat_${tag}`, cleatGeo, matDarkWood));
        cleat.position.set(px, 0.045, L.buttressZ);
        animGroup.add(cleat);

        makeStrutBetween(
            `rear_buttress_${tag}`,
            [px, L.railHighY - 0.04, -0.05],
            [px, 0.06, L.buttressZ + 0.02],
            [0.038, 0.046],
            matWood,
            { embed: 0.03, radialSeg: 8, parent: animGroup }
        );
    }
    postGeo.dispose();
    capGeo.dispose();
    collarGeo.dispose();
    cleatGeo.dispose();

    const makeStakeGeo = (height, rBase, tipRatio) => {
        const neckY = height * (1 - tipRatio);
        return makeLatheProfile([
            [0, 0],
            [rBase * 1.06, 0],
            [rBase * 1.02, height * 0.18],
            [rBase * 0.96, neckY * 0.62],
            [rBase * 0.92, neckY],
            [rBase * 0.42, neckY + height * tipRatio * 0.58],
            [0.008, height - 0.015],
            [0, height]
        ], 10, null, 38);
    };

    const spanStart = -0.66;
    const spanEnd = 0.66;
    const stepX = stakeCount > 1 ? (spanEnd - spanStart) / (stakeCount - 1) : 0;

    for (let i = 0; i < stakeCount; i++) {
        const sx = spanStart + i * stepX;
        const hJitter = (rand() - 0.5) * 0.12;
        const stakeH = L.wallH + hJitter;
        const rLocal = L.rStake * (0.92 + rand() * 0.16);
        const sGeo = makeStakeGeo(stakeH, rLocal, 0.22);
        const useLight = (i % 3 === 1);
        const stake = markNamedPart(makeMesh(`palisade_stake_${i + 1}`, sGeo, useLight ? matTipWood : matWood));
        stake.position.set(sx, 0.02, (rand() - 0.5) * 0.018);
        stake.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI * 2, (rand() - 0.5) * 0.055);
        animGroup.add(stake);
        sGeo.dispose();
    }

    const pikeCount = stakeCount - 1;
    const pikeGeo = makeStakeGeo(L.pikeLen, L.rPike, 0.28);
    const ropeGeo = new THREE.TorusGeometry(L.rPike + 0.024, 0.015, 6, 12);

    for (let i = 0; i < pikeCount; i++) {
        const px = spanStart + (i + 0.5) * stepX;
        const pike = markNamedPart(makeMesh(`forward_pike_${i + 1}`, pikeGeo, matTipWood));
        pike.position.set(px, 0.10, -0.02);
        pike.rotation.set(0.78 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
        animGroup.add(pike);

        const lash = makeMesh(`pike_rope_lash_${i + 1}`, ropeGeo, matRope);
        lash.position.set(px, L.railLowY + 0.01, L.railZOff + 0.045);
        lash.rotation.set(0.78, 0, 0.25);
        animGroup.add(lash);
    }
    pikeGeo.dispose();
    ropeGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.022, 0.006, 1, 2.6));
    for (const [pi, px] of [[1, -0.34], [2, 0.34]]) {
        const plateF = makeMesh(`iron_brace_plate_f_${pi}`, plateGeo, matIron);
        plateF.position.set(px, L.railHighY, L.railZOff + L.railD * 0.5 + 0.004);
        const boltP = makeMesh(`iron_brace_bolt_${pi}`, boltGeo, matBrass);
        boltP.position.set(px, L.railHighY, L.railZOff + L.railD * 0.5 + 0.018);
        animGroup.add(plateF, boltP);
    }
    plateGeo.dispose();
    boltGeo.dispose();

    const stoneCoords = [
        [-0.72, 0.065, 0.21, 0.11],
        [-0.18, 0.055, 0.23, 0.095],
        [0.44, 0.062, 0.21, 0.105],
        [0.22, 0.058, -0.22, 0.098]
    ];
    for (let i = 0; i < stoneCoords.length; i++) {
        const [bx, by, bz, rStone] = stoneCoords[i];
        const bGeo = makeFaceted(makeSmoothBlob(rStone, { wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 31 + i * 17 }));
        const stone = makeMesh(`earthwork_stone_${i + 1}`, bGeo, matEarth);
        stone.position.set(bx, by, bz);
        stone.rotation.y = rand() * Math.PI;
        animGroup.add(stone);
        bGeo.dispose();
    }

    if (hasWarBrazier) {
        const bx = L.postX;
        const bY = L.postH - 0.14;
        const bZ = 0.24;

        const arm = markNamedPart(makeMesh('brazier_bracket_arm', makeRoundedBox(0.056, 0.056, 0.24, 0.008, 1, 2.6), matIron));
        arm.position.set(bx, bY, 0.13);
        animGroup.add(arm);

        makeStrutBetween('brazier_bracket_brace', [bx, bY - 0.18, 0.05], [bx, bY - 0.01, bZ - 0.03], [0.016, 0.018], matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.042, 0],
            [0.092, 0.075],
            [0.108, 0.145],
            [0.094, 0.155],
            [0.078, 0.085],
            [0, 0.055]
        ], 10, null, 40);
        const bowl = markNamedPart(makeMesh('war_brazier_basket', bowlGeo, matIron));
        bowl.position.set(bx, bY + 0.01, bZ);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const rimRingGeo = new THREE.TorusGeometry(0.102, 0.012, 6, 12);
        rimRingGeo.rotateX(Math.PI * 0.5);
        const rimRing = makeMesh('war_brazier_rim', rimRingGeo, matBrass);
        rimRing.position.set(bx, bY + 0.15, bZ);
        animGroup.add(rimRing);
        rimRingGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));
        flameGeo.scale(0.85, 1.45, 0.85);
        const flameMesh = markNamedPart(makeMesh('war_brazier_flame', flameGeo, matFlame, false));
        flameMesh.position.set(bx, bY + 0.19, bZ);
        animGroup.add(flameMesh);
        flameGeo.dispose();

        const shieldGeo = makeRoundedBox(0.28, 0.34, 0.036, 0.010, 2, 2.5);
        const shield = markNamedPart(makeMesh('siege_heraldry_shield', shieldGeo, matDarkWood));
        shield.position.set(-0.34, L.railHighY - 0.04, L.railZOff + L.railD * 0.5 + 0.022);
        animGroup.add(shield);
        shieldGeo.dispose();

        const shieldRim = makeMesh('siege_shield_boss', new THREE.CylinderGeometry(0.032, 0.036, 0.024, 8), matBrass);
        shieldRim.rotation.x = Math.PI * 0.5;
        shieldRim.position.set(-0.34, L.railHighY - 0.04, L.railZOff + L.railD * 0.5 + 0.045);
        animGroup.add(shieldRim);

        mountSurfaceDecal('siege_shield_decal', shield, matShieldDecal, [0.22, 0.27], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_fence', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_fence', 'modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}