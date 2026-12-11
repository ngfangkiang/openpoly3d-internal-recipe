// Asset: modular_ice_cave_tunnel | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2.000m seamless ice cave tunnel segment with vaulted glacial arch, optional mining support ribs, and crystal/icicle density tiers.

export const meta = {
    id: 'modular_ice_cave_tunnel',
    name: 'Modular Ice Cave Tunnel',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_tunnel', 'tiling_wall'],
    sceneTags: ['ice', 'cave', 'tunnel', 'modular', 'arctic', 'crystal', 'mining'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_azure', options: ['glacier_azure', 'frostbite_slate', 'aurora_crystal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tunnelHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSupportRibs: { type: 'boolean', group: 'structure', default: true },
        crystalDensity: { type: 'select', group: 'structure', default: 'standard', options: ['sparse', 'standard', 'rich'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Glacier Mine Tunnel', values: { colorway: 'glacier_azure', accentColor: '', tunnelHeight: 3.0, hasSupportRibs: true, crystalDensity: 'standard', nightMode: false } },
        compact_min: { label: 'Low Bare Ice Bore', values: { colorway: 'frostbite_slate', accentColor: '', tunnelHeight: 2.6, hasSupportRibs: false, crystalDensity: 'sparse', nightMode: false } },
        grand_max: { label: 'Grand Crystal Vault', values: { colorway: 'glacier_azure', accentColor: '', tunnelHeight: 3.4, hasSupportRibs: true, crystalDensity: 'rich', nightMode: false } },
        night_or_state: { label: 'Aurora Cavern Night', values: { colorway: 'aurora_crystal', accentColor: '#2CEAA3', tunnelHeight: 3.0, hasSupportRibs: true, crystalDensity: 'rich', nightMode: true } },
        alt_silhouette: { label: 'Tall Natural Frost Cave', values: { colorway: 'frostbite_slate', accentColor: '#4DA6FF', tunnelHeight: 3.2, hasSupportRibs: false, crystalDensity: 'standard', nightMode: false } }
    },
    relatedAssets: ['ice_cave_corner_90', 'ice_cave_t_junction', 'frozen_mine_cart', 'glowing_ice_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_azure', 'frostbite_slate', 'aurora_crystal'], 'glacier_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tunnelHeight = clamp(options.tunnelHeight, 2.6, 3.4, 3.0);
    const hasSupportRibs = options.hasSupportRibs !== undefined ? Boolean(options.hasSupportRibs) : true;
    const crystalDensity = pick(options.crystalDensity, ['sparse', 'standard', 'rich'], 'standard');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tunnelHeight, hasSupportRibs, crystalDensity, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_azure: { rock: '#4E6882', ice: '#8FD3F4', snow: '#E4F1FA', wood: '#6B492D', iron: '#38424E', glow: '#00E5FF', signBg: '#273545' },
        frostbite_slate: { rock: '#475261', ice: '#B2DFF5', snow: '#EDF5FB', wood: '#5E442F', iron: '#313842', glow: '#4DA6FF', signBg: '#252E3A' },
        aurora_crystal: { rock: '#484D6E', ice: '#9FC8F5', snow: '#EAEFF8', wood: '#523D36', iron: '#323646', glow: '#2CEAA3', signBg: '#242A3E' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        tunnelH: tunnelHeight,
        tunnelD: 2.44,
        floorH: 0.16,
        boreHalfW: 0.80,
        outerHalfW: 1.20,
        innerArchH: tunnelHeight - 0.56,
        outerVaultH: tunnelHeight - 0.24,
        ribOffsetX: 0.56,
        postW: 0.13
    });

    const matRock = makeMat('mat_ice_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.tunnelH]
    });
    const matIce = makeMat('mat_ice_glacier', 'primary_surface', {
        color: pal.ice, roughness: 0.24, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.18,
        aoYRange: [0, L.tunnelH]
    });
    const matSnow = makeMat('mat_snow_crust', 'secondary_trim', {
        color: pal.snow, roughness: 0.90, metalness: 0.01, aoYRange: [0, L.tunnelH]
    });
    const matCrystalGlass = makeMat('mat_ice_crystal_glass', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matWood = makeMat('mat_mine_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_ice_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_cave_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2F7FC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ICE TUNNEL', w * 0.5, h * 0.70, w - 44);
    }, {
        width: 256, height: 160, roughness: 0.42, metalness: 0.12,
        transparent: false, dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_rock) matByName.mat_ice_rock.color.set(p.rock);
        if (matByName.mat_ice_glacier) matByName.mat_ice_glacier.color.set(p.ice);
        if (matByName.mat_snow_crust) matByName.mat_snow_crust.color.set(p.snow);
        if (matByName.mat_ice_crystal_glass) matByName.mat_ice_crystal_glass.color.set(p.ice);
        if (matByName.mat_mine_wood) matByName.mat_mine_wood.color.set(p.wood);
        if (matByName.mat_mine_iron) matByName.mat_mine_iron.color.set(p.iron);
        if (matByName.mat_ice_glow) {
            matByName.mat_ice_glow.color.set(g);
            setDayEmissive(matByName.mat_ice_glow, g, 0.30);
            setNightEmissive(matByName.mat_ice_glow, g, 1.65);
        }
        if (matByName.mat_cave_sign_decal) {
            setNightEmissive(matByName.mat_cave_sign_decal, g, 0.35);
        }
    });

    const floorMesh = markNamedPart(makeMesh(
        'tunnel_floor_base',
        makeRoundedBox(L.wallW, L.floorH, L.tunnelD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matRock
    ));
    floorMesh.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorMesh);

    const icePath = markNamedPart(makeMesh(
        'tunnel_ice_path',
        makeRoundedBox(L.wallW, 0.030, L.boreHalfW * 1.42, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matIce
    ));
    icePath.position.set(0, L.floorH + 0.015, 0);
    animGroup.add(icePath);

    const curbGeo = makeRoundedBox(L.wallW, 0.11, 0.24, 0.022, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const curb = makeMesh(`tunnel_snow_curb_${tag}`, curbGeo, matSnow);
        curb.position.set(0, L.floorH + 0.055, sgn * (L.boreHalfW - 0.11));
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const vaultBaseY = L.floorH - 0.012;
    const innerH = L.innerArchH;
    const outerH = L.outerVaultH;
    const rockVaultPts = [
        [-L.boreHalfW - 0.03, 0],
        [-L.boreHalfW - 0.02, innerH * 0.52],
        [-L.boreHalfW * 0.68, innerH * 0.84],
        [-L.boreHalfW * 0.26, innerH * 0.99],
        [L.boreHalfW * 0.26, innerH * 0.99],
        [L.boreHalfW * 0.68, innerH * 0.84],
        [L.boreHalfW + 0.02, innerH * 0.52],
        [L.boreHalfW + 0.03, 0],
        [L.outerHalfW, 0],
        [L.outerHalfW * 0.95, outerH * 0.46],
        [L.outerHalfW * 0.72, outerH * 0.82],
        [L.outerHalfW * 0.30, outerH],
        [-L.outerHalfW * 0.30, outerH],
        [-L.outerHalfW * 0.72, outerH * 0.82],
        [-L.outerHalfW * 0.95, outerH * 0.46],
        [-L.outerHalfW, 0]
    ];
    const rockVaultGeo = makeFaceted(makeBeveledExtrude(rockVaultPts, L.wallW, 0, { axis: 'x' }));
    const rockVault = markNamedPart(makeMesh('tunnel_rock_vault', rockVaultGeo, matRock));
    rockVault.position.set(0, vaultBaseY, 0);
    animGroup.add(rockVault);

    const iceLinerPts = [
        [-L.boreHalfW + 0.05, 0],
        [-L.boreHalfW + 0.06, innerH * 0.50],
        [-L.boreHalfW * 0.60, innerH * 0.80],
        [-L.boreHalfW * 0.22, innerH * 0.94],
        [L.boreHalfW * 0.22, innerH * 0.94],
        [L.boreHalfW * 0.60, innerH * 0.80],
        [L.boreHalfW - 0.06, innerH * 0.50],
        [L.boreHalfW - 0.05, 0],
        [L.boreHalfW + 0.04, 0],
        [L.boreHalfW + 0.04, innerH * 0.53],
        [L.boreHalfW * 0.70, innerH * 0.86],
        [L.boreHalfW * 0.28, innerH * 1.02],
        [-L.boreHalfW * 0.28, innerH * 1.02],
        [-L.boreHalfW * 0.70, innerH * 0.86],
        [-L.boreHalfW - 0.04, innerH * 0.53],
        [-L.boreHalfW - 0.04, 0]
    ];
    const iceLinerGeo = makeFaceted(makeBeveledExtrude(iceLinerPts, L.wallW, 0, { axis: 'x' }));
    const iceLiner = markNamedPart(makeMesh('tunnel_ice_liner', iceLinerGeo, matIce));
    iceLiner.position.set(0, vaultBaseY, 0);
    animGroup.add(iceLiner);

    const capBaseY = vaultBaseY + outerH * 0.80;
    const capH = L.tunnelH - capBaseY;
    const snowCapPts = [
        [-L.outerHalfW * 0.74, 0],
        [-L.outerHalfW * 0.30, outerH * 0.18],
        [L.outerHalfW * 0.30, outerH * 0.18],
        [L.outerHalfW * 0.74, 0],
        [L.outerHalfW * 0.70, capH * 0.45],
        [L.outerHalfW * 0.32, capH],
        [-L.outerHalfW * 0.32, capH],
        [-L.outerHalfW * 0.70, capH * 0.45]
    ];
    const snowCapGeo = makeBeveledExtrude(snowCapPts, L.wallW, 0, { axis: 'x' });
    const snowCap = markNamedPart(makeMesh('tunnel_snow_cap', snowCapGeo, matSnow));
    snowCap.position.set(0, capBaseY, 0);
    animGroup.add(snowCap);

    const boulderSpecs = [
        [-0.58, 0.56, 1.08, 0.28, 1.15, 0.95, 0.72, 11],
        [0.48, 0.48, 1.10, 0.26, 1.08, 0.88, 0.68, 23],
        [-0.08, 1.24, 1.02, 0.24, 1.22, 0.80, 0.62, 37],
        [-0.52, 0.54, -1.08, 0.27, 1.12, 0.92, 0.70, 51],
        [0.54, 0.62, -1.06, 0.29, 1.16, 0.98, 0.74, 67],
        [0.06, 1.32, -1.00, 0.23, 1.18, 0.78, 0.60, 83]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, by, bz, rBlob, sx, sy, sz, bSeed] = boulderSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rBlob, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed })));
        const bMesh = makeMesh(`outer_glacial_rock_${i + 1}`, bGeo, matRock);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    const ledgeSpecs = [
        [-0.58, 0.80, 1.10, 0.44, 0.10, 0.24],
        [0.48, 0.70, 1.12, 0.42, 0.09, 0.22],
        [-0.52, 0.78, -1.10, 0.44, 0.10, 0.24],
        [0.54, 0.88, -1.08, 0.46, 0.10, 0.24]
    ];
    for (let i = 0; i < ledgeSpecs.length; i++) {
        const [lx, ly, lz, lw, lh, ld] = ledgeSpecs[i];
        const lMesh = makeMesh(`outer_snow_ledge_${i + 1}`, makeRoundedBox(lw, lh, ld, 0.024, 1, 2.4), matSnow);
        lMesh.position.set(lx, ly, lz);
        lMesh.rotation.z = (rand() - 0.5) * 0.08;
        animGroup.add(lMesh);
    }

    const signPlate = markNamedPart(makeMesh(
        'cave_sector_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.28, 0.036, 0.010, 1, 2.6)),
        matIron
    ));
    signPlate.position.set(0.42, 1.38, 1.06);
    signPlate.rotation.y = 0.06;
    animGroup.add(signPlate);
    mountSurfaceDecal('cave_sector_sign_decal', signPlate, matSignDecal, [0.40, 0.24], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.095, 0.02], [0.072, 0.22], [0.028, 0.42], [0, 0.48]
    ], 6)));
    for (const [si, sx, sz, sc, rx, rz] of [
        [1, -0.34, 0.18, 0.92, 0.14, 0.12],
        [2, 0.42, -0.22, 1.05, -0.16, -0.10]
    ]) {
        const spike = makeMesh(`top_ridge_ice_spike_${si}`, spikeGeo, matIce);
        spike.position.set(sx, L.tunnelH - 0.14, sz);
        spike.scale.set(sc, sc, sc);
        spike.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    if (hasSupportRibs) {
        const postH = innerH * 0.72;
        const collarY = vaultBaseY + innerH * 0.80;
        const postZ = L.boreHalfW - 0.13;
        const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.014, 1, 2.5);
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05, 0.10, L.postW + 0.05, 0.010, 1, 2.6));
        const collarGeo = makeRoundedBox(L.postW + 0.01, 0.14, postZ * 2 + 0.06, 0.014, 1, 2.5);
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.18, 0.18, 0.008, 1, 2.6));
        const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, L.postW + 0.056, 6);
        boltGeo.rotateZ(Math.PI * 0.5);

        for (const [ri, rx] of [[1, -L.ribOffsetX], [2, L.ribOffsetX]]) {
            const collar = markNamedPart(makeMesh(`support_rib_collar_${ri}`, collarGeo, matWood));
            collar.position.set(rx, collarY, 0);
            animGroup.add(collar);

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'f' : 'b';
                const post = markNamedPart(makeMesh(`support_rib_post_${ri}_${tag}`, postGeo, matWood));
                post.position.set(rx, L.floorH + postH * 0.5 - 0.01, sgn * postZ);
                animGroup.add(post);

                const shoe = makeMesh(`support_rib_shoe_${ri}_${tag}`, shoeGeo, matIron);
                shoe.position.set(rx, L.floorH + 0.04, sgn * postZ);
                animGroup.add(shoe);

                const brace = makeStrutBetween(
                    `support_rib_brace_${ri}_${tag}`,
                    [rx, L.floorH + postH * 0.58, sgn * (postZ - 0.02)],
                    [rx, collarY - 0.02, sgn * (postZ - 0.34)],
                    0.046, matWood, { embed: 0.03, radialSeg: 6, parent: animGroup }
                );
                brace.userData.aoOccluder = true;

                const gusset = makeMesh(`support_rib_gusset_${ri}_${tag}`, gussetGeo, matIron);
                gusset.position.set(rx, collarY - 0.04, sgn * (postZ - 0.06));
                animGroup.add(gusset);

                const bolt = makeMesh(`support_rib_bolt_${ri}_${tag}`, boltGeo, matIron);
                bolt.position.set(rx, collarY - 0.04, sgn * (postZ - 0.06));
                animGroup.add(bolt);
            }
        }
        postGeo.dispose();
        shoeGeo.dispose();
        collarGeo.dispose();
        gussetGeo.dispose();
        boltGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.068, 0.01], [0.045, 0.045], [0, 0.055]], 8);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));
        const lanternCoords = [
            [1, L.ribOffsetX, L.floorH + 1.48, postZ - 0.14],
            [2, -L.ribOffsetX, L.floorH + 1.48, -(postZ - 0.14)]
        ];
        for (const [li, lx, ly, lz] of lanternCoords) {
            const sgn = lz > 0 ? 1 : -1;
            const arm = makeStrutBetween(
                `mine_lantern_arm_${li}`,
                [lx, ly + 0.10, sgn * postZ],
                [lx, ly + 0.08, lz],
                0.014, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            arm.userData.aoOccluder = false;
            const lTop = makeMesh(`mine_lantern_cap_${li}`, capGeo, matIron);
            lTop.position.set(lx, ly + 0.03, lz);
            const lBot = makeMesh(`mine_lantern_base_${li}`, capGeo, matIron);
            lBot.position.set(lx, ly - 0.09, lz);
            lBot.rotation.x = Math.PI;
            const lCore = markNamedPart(makeMesh(`mine_lantern_core_${li}`, coreGeo, matGlow, false));
            lCore.position.set(lx, ly - 0.025, lz);
            animGroup.add(lTop, lBot, lCore);
        }
        capGeo.dispose();
        coreGeo.dispose();
    }

    const icicleGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.012, 0.06], [0.032, 0.22], [0.054, 0.38], [0, 0.42]
    ], 6));
    const allIcicles = [
        [-0.74, 0.24, 0.85], [-0.18, -0.32, 1.05], [0.22, 0.28, 0.92], [0.76, -0.18, 0.88],
        [-0.46, -0.06, 1.15], [0.04, 0.12, 0.98], [0.46, -0.36, 0.82], [-0.08, 0.42, 0.78],
        [-0.82, -0.26, 0.76], [0.80, 0.34, 0.84], [-0.32, 0.36, 0.96], [0.34, -0.08, 1.10]
    ];
    const icicleCount = crystalDensity === 'sparse' ? 4 : crystalDensity === 'standard' ? 8 : 12;
    for (let i = 0; i < icicleCount; i++) {
        const [ix, iz, sc] = allIcicles[i];
        const archDrop = (iz * iz) * 0.28;
        const icicle = makeMesh(`ceiling_icicle_${i + 1}`, icicleGeo, matCrystalGlass, false);
        icicle.position.set(ix, vaultBaseY + innerH * 0.95 - archDrop - 0.36 * sc, iz);
        icicle.scale.set(sc * 0.92, sc, sc * 0.92);
        icicle.rotation.y = rand() * Math.PI;
        animGroup.add(icicle);
    }
    icicleGeo.dispose();

    const shardOuterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.068, 0.03], [0.076, 0.18], [0.048, 0.34], [0, 0.42]
    ], 6)));
    const shardCoreGeo = makeFaceted(makeLatheProfile([
        [0, 0.04], [0.036, 0.08], [0.040, 0.18], [0.022, 0.28], [0, 0.32]
    ], 6));

    const allCrystals = [
        [-0.78, L.floorH + 0.04, 0.64, 1.00, -0.34, 0.18, true],
        [0.74, L.floorH + 0.04, -0.64, 0.96, 0.36, -0.16, true],
        [-0.24, L.floorH + 0.04, -0.66, 0.84, 0.28, 0.22, false],
        [0.28, L.floorH + 0.04, 0.66, 0.88, -0.30, -0.20, false],
        [-0.72, L.floorH + 0.04, 0.56, 0.66, -0.52, 0.34, false],
        [0.68, L.floorH + 0.04, -0.56, 0.70, 0.48, -0.32, false],
        [-0.04, L.floorH + 0.74, 0.74, 0.78, -0.82, 0.14, true],
        [0.08, L.floorH + 0.78, -0.74, 0.74, 0.80, -0.18, true],
        [-0.84, L.floorH + 0.62, -0.74, 0.72, 0.76, 0.24, false],
        [0.82, L.floorH + 0.66, 0.74, 0.68, -0.78, -0.22, false],
        [-0.38, L.floorH + 0.04, 0.65, 0.62, -0.44, -0.28, false],
        [0.36, L.floorH + 0.04, -0.65, 0.64, 0.46, 0.26, false]
    ];
    const crystalCount = crystalDensity === 'sparse' ? 4 : crystalDensity === 'standard' ? 8 : 12;
    for (let i = 0; i < crystalCount; i++) {
        const [cx, cy, cz, sc, rx, rz, hasCore] = allCrystals[i];
        const shard = makeMesh(`ice_crystal_shard_${i + 1}`, shardOuterGeo, matCrystalGlass, false);
        shard.position.set(cx, cy, cz);
        shard.scale.set(sc, sc, sc);
        shard.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(shard);
        if (hasCore) {
            const core = makeMesh(`ice_crystal_core_${i + 1}`, shardCoreGeo, matGlow, false);
            core.position.set(cx, cy, cz);
            core.scale.set(sc, sc, sc);
            core.rotation.copy(shard.rotation);
            animGroup.add(core);
        }
    }
    shardOuterGeo.dispose();
    shardCoreGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('tile_center', animGroup, [0, L.floorH + 0.03, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({ name: 'col_tunnel_floor', type: 'box', parentNode: animGroup, center: [0, L.floorH * 0.5, 0], halfExtents: [1.0, L.floorH * 0.5, L.tunnelD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_tunnel_wall_front', type: 'box', parentNode: animGroup, center: [0, L.tunnelH * 0.48, 0.98], halfExtents: [1.0, L.tunnelH * 0.46, 0.22], layer: 'architecture' });
    addCollider({ name: 'col_tunnel_wall_back', type: 'box', parentNode: animGroup, center: [0, L.tunnelH * 0.48, -0.98], halfExtents: [1.0, L.tunnelH * 0.46, 0.22], layer: 'architecture' });
    addCollider({ name: 'col_tunnel_roof', type: 'box', parentNode: animGroup, center: [0, L.tunnelH - 0.22, 0], halfExtents: [1.0, 0.22, 0.84], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}