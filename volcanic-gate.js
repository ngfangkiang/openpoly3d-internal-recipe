// Asset: volcanic_gate | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Monumental obsidian & basalt volcanic archway with magma veins, iron portcullis, braziers & asymmetric rune gong.

export const meta = {
    id: 'volcanic_gate',
    name: 'Volcanic Obsidian Gate',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['archway_passage', 'volcanic_landmark', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['volcanic', 'lava', 'gate', 'obsidian', 'archway', 'fortress', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_ember', 'sulfur_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasBraziersAndChains: { type: 'boolean', group: 'structure', default: true },
        hasPortcullis: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Gate', values: { colorway: 'obsidian_magma', accentColor: '', archSpan: 3.2, hasBraziersAndChains: true, hasPortcullis: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ash Outpost Arch', values: { colorway: 'ash_ember', accentColor: '', archSpan: 2.6, hasBraziersAndChains: false, hasPortcullis: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Caldera Citadel', values: { colorway: 'obsidian_magma', accentColor: '', archSpan: 3.8, hasBraziersAndChains: true, hasPortcullis: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sulfur Night Portal', values: { colorway: 'sulfur_basalt', accentColor: '#FF6B1A', archSpan: 3.2, hasBraziersAndChains: true, hasPortcullis: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironclad Ash Gate', values: { colorway: 'ash_ember', accentColor: '#FF3B6B', archSpan: 3.5, hasBraziersAndChains: false, hasPortcullis: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_obsidian_tower', 'volcanic_magma_bridge', 'volcanic_lava_brazier', 'volcanic_basalt_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_ember', 'sulfur_basalt'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 3.8, 3.2);
    const hasBraziersAndChains = options.hasBraziersAndChains !== undefined ? Boolean(options.hasBraziersAndChains) : true;
    const hasPortcullis = options.hasPortcullis !== undefined ? Boolean(options.hasPortcullis) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasBraziersAndChains, hasPortcullis, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#3A3D45', obsidian: '#21242C', ash: '#5A5E68', iron: '#343942', bronze: '#B87C3C', glow: '#FF6A1A' },
        ash_ember: { basalt: '#525258', obsidian: '#2C2A30', ash: '#747278', iron: '#3B3A40', bronze: '#C48A47', glow: '#FF4522' },
        sulfur_basalt: { basalt: '#3F4440', obsidian: '#222826', ash: '#62685C', iron: '#323836', bronze: '#CCA23E', glow: '#FFB82E' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanS = archSpan * S;
    const pylonW = 1.38 * S;
    const pylonD = 1.72 * S;
    const pylonH = 4.45 * S;
    const plinthH = 0.34 * S;
    const plinthW = spanS + pylonW * 2 + 1.50 * S;
    const plinthD = 3.25 * S;
    const archCenterX = spanS * 0.5 + pylonW * 0.5;
    const pylonBaseY = plinthH - 0.02 * S;
    const archSpringY = pylonBaseY + 2.75 * S;
    const archRiseH = 1.05 * S;
    const lintelH = 0.86 * S;
    const lintelBaseY = archSpringY + archRiseH - 0.10 * S;
    const lintelTopY = lintelBaseY + lintelH;

    const L = strictLayout({
        S, spanS, pylonW, pylonD, pylonH,
        plinthW, plinthH, plinthD,
        archCenterX, pylonBaseY, archSpringY, archRiseH,
        lintelH, lintelBaseY, lintelTopY,
        causewayW: spanS + 0.16 * S,
        causewayH: 0.14 * S,
        causewayTopY: plinthH + 0.12 * S,
        pylonTaper: 0.86,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.55, 2.40)
    });

    const matBasalt = makeMat('mat_vg_basalt', 'stone_mineral', { color: pal.basalt, roughness: 0.88, metalness: 0.03, microKind: 'stone' });
    const matObsidian = makeMat('mat_vg_obsidian', 'primary_surface', { color: pal.obsidian, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22 });
    const matAsh = makeMat('mat_vg_ash_trim', 'secondary_trim', { color: pal.ash, roughness: 0.84, metalness: 0.04, microKind: 'stone' });
    const matIron = makeMat('mat_vg_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBronze = makeMat('mat_vg_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matMagma = makeMat('mat_vg_magma', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vg_basalt) matByName.mat_vg_basalt.color.set(p.basalt);
        if (matByName.mat_vg_obsidian) matByName.mat_vg_obsidian.color.set(p.obsidian);
        if (matByName.mat_vg_ash_trim) matByName.mat_vg_ash_trim.color.set(p.ash);
        if (matByName.mat_vg_iron) matByName.mat_vg_iron.color.set(p.iron);
        if (matByName.mat_vg_bronze) matByName.mat_vg_bronze.color.set(p.bronze);
        if (matByName.mat_vg_magma) {
            matByName.mat_vg_magma.color.set(g);
            setDayEmissive(matByName.mat_vg_magma, g, 0.65);
            setNightEmissive(matByName.mat_vg_magma, g, 1.75);
        }
    });

    // 1. Stepped Volcanic Plinth, Causeway & Magma Trenches
    const plinth = markNamedPart(makeMesh('volcanic_gate_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, L.smoothness), matBasalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const causeway = markNamedPart(makeMesh('volcanic_causeway_deck', makeRoundedBox(L.causewayW, L.causewayH, L.plinthD - 0.16 * S, 0.04 * S, 2, 2.5), matAsh));
    causeway.position.set(0, L.plinthH + L.causewayH * 0.5 - 0.02 * S, 0);
    animGroup.add(causeway);

    const stepGeo = makeRoundedBox(L.causewayW - 0.36 * S, 0.10 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const step = makeMesh(`causeway_threshold_${sz > 0 ? 'f' : 'b'}`, stepGeo, matObsidian);
        step.position.set(0, L.plinthH + 0.04 * S, sz * (L.plinthD * 0.5 - 0.24 * S));
        animGroup.add(step);
    }
    stepGeo.dispose();

    const trenchGeo = makeRoundedBox(0.32 * S, 0.06 * S, L.plinthD - 0.42 * S, 0.02 * S, 1, 2.5);
    const curbGeo = makeRoundedBox(0.18 * S, 0.12 * S, L.plinthD - 0.30 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const trench = makeMesh(`magma_trench_${sideTag}`, trenchGeo, matMagma, false);
        trench.position.set(sx * (L.causewayW * 0.5 + 0.18 * S), L.plinthH + 0.015 * S, 0);
        const curb = makeMesh(`causeway_curb_${sideTag}`, curbGeo, matObsidian);
        curb.position.set(sx * (L.causewayW * 0.5 - 0.06 * S), L.causewayTopY + 0.03 * S, 0);
        animGroup.add(trench, curb);
    }
    trenchGeo.dispose();
    curbGeo.dispose();

    // 2. Twin Tapered Obsidian Bastion Pylons & Buttresses
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.09 * S, 2, L.smoothness, L.pylonTaper));
    const pylonBaseGeo = makeRoundedBox(L.pylonW + 0.28 * S, 0.52 * S, L.pylonD + 0.28 * S, 0.07 * S, 2, 2.45, 0.94);
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.16 * S, 0.42 * S, L.pylonD + 0.16 * S, 0.06 * S, 2, 2.45, 1.08));
    const buttressPts = [[-0.44 * S, 0], [0.44 * S, 0], [0.20 * S, 1.95 * S], [-0.28 * S, 2.25 * S]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.34 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.04 * S }));
    const alcoveGeo = makeRecessedPanel(0.54 * S, 1.55 * S, 0.24 * S, 0.09 * S, 0.14 * S, 0.02 * S);
    const veinGeo = makeRoundedBox(0.14 * S, 1.24 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    const bandGeo = makeRoundedBox(L.pylonW + 0.04 * S, 0.18 * S, L.pylonD + 0.04 * S, 0.03 * S, 1, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.055 * S, 8, 6);

    const pylonMeshes = { l: null, r: null };
    const alcoveY = L.pylonBaseY + 1.85 * S;
    const taperAtAlcove = 1 - (1 - L.pylonTaper) * ((alcoveY - L.pylonBaseY) / L.pylonH);
    const pylonSlopeZ = Math.atan2(L.pylonD * 0.5 * (1 - L.pylonTaper), L.pylonH);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.archCenterX;

        const pylon = markNamedPart(makeMesh(`volcanic_pylon_${tag}`, pylonGeo, matObsidian));
        pylon.position.set(px, L.pylonBaseY + L.pylonH * 0.5, 0);
        animGroup.add(pylon);
        pylonMeshes[tag] = pylon;

        const pBase = makeMesh(`pylon_collar_base_${tag}`, pylonBaseGeo, matBasalt);
        pBase.position.set(px, L.pylonBaseY + 0.26 * S, 0);
        const pCap = makeMesh(`pylon_capital_${tag}`, pylonCapGeo, matAsh);
        pCap.position.set(px, L.pylonBaseY + L.pylonH + 0.14 * S, 0);
        animGroup.add(pBase, pCap);

        const topMerlonGeo = makeRoundedBox(0.42 * S, 0.44 * S, 0.42 * S, 0.04 * S, 1, 2.5, 0.82);
        for (const sz of [-1, 1]) {
            const merlon = makeMesh(`pylon_merlon_${tag}_${sz > 0 ? 'f' : 'b'}`, topMerlonGeo, matObsidian);
            merlon.position.set(px + sx * 0.34 * S, L.pylonBaseY + L.pylonH + 0.52 * S, sz * (L.pylonD * 0.34));
            animGroup.add(merlon);
        }
        topMerlonGeo.dispose();

        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const but = makeMesh(`pylon_buttress_${tag}_${fTag}`, buttressGeo, matBasalt);
            but.position.set(px + sx * (L.pylonW * 0.46), L.pylonBaseY + 0.02 * S, sz * (L.pylonD * 0.28));
            if (sx < 0) but.rotation.y = Math.PI;
            animGroup.add(but);

            const alcZ = sz * (L.pylonD * 0.5 * taperAtAlcove + 0.05 * S);
            const alcove = makeMesh(`pylon_rune_alcove_${tag}_${fTag}`, alcoveGeo, matAsh);
            alcove.position.set(px, alcoveY, alcZ);
            alcove.rotation.y = sz > 0 ? 0 : Math.PI;
            alcove.rotateX(-pylonSlopeZ);
            const vein = makeMesh(`pylon_magma_vein_${tag}_${fTag}`, veinGeo, matMagma, false);
            vein.position.set(px, alcoveY, alcZ + sz * 0.02 * S);
            vein.rotation.y = sz > 0 ? 0 : Math.PI;
            vein.rotateX(-pylonSlopeZ);
            animGroup.add(alcove, vein);
        }

        for (const [bi, byFrac] of [[1, 0.28], [2, 0.68]]) {
            const bScale = 1 - (1 - L.pylonTaper) * byFrac;
            const band = makeMesh(`pylon_iron_band_${tag}_${bi}`, bandGeo, matIron);
            band.scale.set(bScale, 1, bScale);
            band.position.set(px, L.pylonBaseY + L.pylonH * byFrac, 0);
            animGroup.add(band);

            for (const rz of [-1, 1]) {
                const riv = makeMesh(`pylon_rivet_${tag}_${bi}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
                riv.position.set(px, L.pylonBaseY + L.pylonH * byFrac, rz * (L.pylonD * 0.5 * bScale + 0.04 * S));
                animGroup.add(riv);
            }
        }
    }
    pylonGeo.dispose(); pylonBaseGeo.dispose(); pylonCapGeo.dispose(); buttressGeo.dispose();
    alcoveGeo.dispose(); veinGeo.dispose(); bandGeo.dispose(); rivetGeo.dispose();

    // 3. Sculpted Volcanic Arch Bridge, Crown Lintel, Keystone & 512px Rune Decal
    const halfSpan = L.spanS * 0.5;
    const archOuterX = halfSpan + 0.34 * S;
    const archPts = [
        [-archOuterX, 0],
        [-halfSpan, 0],
        [-halfSpan * 0.88, L.archRiseH * 0.42],
        [-halfSpan * 0.54, L.archRiseH * 0.82],
        [0, L.archRiseH],
        [halfSpan * 0.54, L.archRiseH * 0.82],
        [halfSpan * 0.88, L.archRiseH * 0.42],
        [halfSpan, 0],
        [archOuterX, 0],
        [archOuterX, L.archRiseH + 0.38 * S],
        [-archOuterX, L.archRiseH + 0.38 * S]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.pylonD * 0.72, 0.05 * S, { axis: 'z', cornerRadius: 0.04 * S }));
    const archMesh = markNamedPart(makeMesh('volcanic_arch_bridge', archGeo, matObsidian));
    archMesh.position.set(0, L.archSpringY, 0);
    animGroup.add(archMesh);
    archGeo.dispose();

    const lintelW = L.spanS + L.pylonW * 1.32;
    const lintelCrown = markNamedPart(makeMesh('volcanic_lintel_crown', bakeConvexEdgeHighlight(makeRoundedBox(lintelW, L.lintelH, L.pylonD * 0.86, 0.07 * S, 2, 2.45, 1.05)), matBasalt));
    lintelCrown.position.set(0, L.lintelBaseY + L.lintelH * 0.5, 0);
    animGroup.add(lintelCrown);

    const walkway = makeMesh('lintel_top_walkway', makeRoundedBox(lintelW - 0.24 * S, 0.14 * S, L.pylonD * 0.68, 0.03 * S, 1, 2.5), matAsh);
    walkway.position.set(0, L.lintelTopY + 0.05 * S, 0);
    animGroup.add(walkway);

    const keystone = markNamedPart(makeMesh('volcanic_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 1.12 * S, L.pylonD * 0.98, 0.06 * S, 2, 2.45, 1.12)), matObsidian));
    keystone.position.set(0, L.lintelBaseY + L.lintelH * 0.46, 0);
    animGroup.add(keystone);

    const runeDecalMat = makeCanvasDecal('mat_vg_keystone_rune', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.10);
        ctx2d.lineTo(w * 0.80, h * 0.48);
        ctx2d.lineTo(w * 0.50, h * 0.90);
        ctx2d.lineTo(w * 0.20, h * 0.48);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.50, h * 0.76);
        ctx2d.moveTo(w * 0.34, h * 0.48);
        ctx2d.lineTo(w * 0.66, h * 0.48);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.48, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.22, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    mountSurfaceDecal('keystone_rune_front', keystone, runeDecalMat, [0.64 * S, 0.72 * S], { face: '+z', surfaceOffset: 0.014 * S, parent: animGroup });
    mountSurfaceDecal('keystone_rune_back', keystone, runeDecalMat, [0.64 * S, 0.72 * S], { face: '-z', surfaceOffset: 0.014 * S, parent: animGroup });

    const hornPts = [[0, 0], [0.46 * S, 0], [0.34 * S, 0.62 * S], [0.64 * S, 1.24 * S], [0.12 * S, 0.88 * S], [-0.04 * S, 0.26 * S]];
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.26 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    for (const sx of [-1, 1]) {
        const horn = markNamedPart(makeMesh(`arch_obsidian_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matObsidian));
        horn.position.set(sx * 0.52 * S, L.lintelTopY - 0.06 * S, 0);
        if (sx < 0) horn.rotation.y = Math.PI;
        animGroup.add(horn);
    }
    hornGeo.dispose();

    // 4. Forged-Iron Spiked Portcullis (Structure Toggle)
    if (hasPortcullis) {
        const portY = L.archSpringY + 0.18 * S;
        const barW = L.spanS + 0.12 * S;
        const crossGeo = makeRoundedBox(barW, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.5);
        for (const [ci, cy] of [[1, portY], [2, portY + 0.44 * S]]) {
            const cb = makeMesh(`portcullis_crossbar_${ci}`, crossGeo, matIron);
            cb.position.set(0, cy, 0);
            animGroup.add(cb);
        }
        crossGeo.dispose();

        const spikeCount = Math.max(5, Math.round(archSpan * 1.8));
        const spikeShaftGeo = makeRoundedBox(0.08 * S, 0.72 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        const spikeTipGeo = makeFaceted(new THREE.ConeGeometry(0.065 * S, 0.24 * S, 4));
        spikeTipGeo.rotateX(Math.PI);
        for (let si = 0; si < spikeCount; si++) {
            const frac = (si + 0.5) / spikeCount - 0.5;
            const sxPos = frac * (L.spanS - 0.26 * S);
            const shaft = makeMesh(`portcullis_bar_${si + 1}`, spikeShaftGeo, matIron);
            shaft.position.set(sxPos, portY + 0.26 * S, 0);
            const tip = makeMesh(`portcullis_tip_${si + 1}`, spikeTipGeo, matBronze);
            tip.position.set(sxPos, portY - 0.18 * S, 0);
            animGroup.add(shaft, tip);
        }
        spikeShaftGeo.dispose();
        spikeTipGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `portcullis_hoist_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.spanS * 0.32), portY + 0.46 * S, 0],
                [sx * (L.spanS * 0.32), L.lintelBaseY + 0.08 * S, 0],
                0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    // 5. Twin Plinth Magma Braziers & Draped Iron Chains (Structure Toggle)
    if (hasBraziersAndChains) {
        const pedGeo = makeRoundedBox(0.56 * S, 0.64 * S, 0.56 * S, 0.05 * S, 2, 2.45, 0.86);
        const bowlPts = [
            [0, 0], [0.16 * S, 0], [0.22 * S, 0.14 * S], [0.40 * S, 0.32 * S],
            [0.44 * S, 0.42 * S], [0.34 * S, 0.42 * S], [0.26 * S, 0.24 * S], [0, 0.22 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlPts, 14);
        const emberGeo = makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0 }));

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ped = markNamedPart(makeMesh(`volcanic_brazier_ped_${tag}`, pedGeo, matBasalt));
            placeOnPlinth(ped, plinth, { xRatio: sx * 0.84, zRatio: 0.66, margin: 0.14 * S, embed: 0.03 * S });
            animGroup.add(ped);

            const bowl = makeMesh(`volcanic_brazier_bowl_${tag}`, bowlGeo, matIron);
            bowl.position.set(ped.position.x, ped.position.y + 0.28 * S, ped.position.z);
            const ember = makeMesh(`volcanic_brazier_ember_${tag}`, emberGeo, matMagma, false);
            ember.position.set(ped.position.x, ped.position.y + 0.58 * S, ped.position.z);
            animGroup.add(bowl, ember);

            const chainPts = [
                [sx * (L.archCenterX - L.pylonW * 0.36), L.pylonBaseY + 3.45 * S, L.pylonD * 0.42],
                [sx * (L.spanS * 0.28), L.pylonBaseY + 2.96 * S, L.pylonD * 0.48],
                [sx * 0.36 * S, L.lintelBaseY + 0.18 * S, L.pylonD * 0.44]
            ];
            const chainGeo = makeTaperedTube(chainPts, 0.038 * S, 14, 7);
            const chain = makeMesh(`gate_drape_chain_${tag}`, chainGeo, matBronze);
            animGroup.add(chain);
            chainGeo.dispose();
        }
        pedGeo.dispose(); bowlGeo.dispose(); emberGeo.dispose();
    }

    // 6. Hero Asymmetric Accents: Left Forged War-Gong Bracket & Right Obsidian Crystal Cluster
    const gongArmY = L.pylonBaseY + 3.20 * S;
    const gongStartX = L.archCenterX + L.pylonW * 0.38;
    const gongEndX = gongStartX + 0.82 * S;
    makeStrutBetween('gong_bracket_arm', [gongStartX, gongArmY, 0], [gongEndX, gongArmY, 0], 0.042 * S, matIron, { parent: animGroup, embed: 0.06 * S });
    makeStrutBetween('gong_bracket_brace', [gongStartX, gongArmY - 0.52 * S, 0], [gongEndX - 0.22 * S, gongArmY, 0], 0.030 * S, matIron, { parent: animGroup, embed: 0.04 * S });

    const gongCenterX = gongStartX + 0.48 * S;
    const gongY = gongArmY - 0.56 * S;
    const gongPts = [[0, -0.05 * S], [0.34 * S, -0.05 * S], [0.38 * S, 0], [0.34 * S, 0.05 * S], [0, 0.05 * S]];
    const gongGeo = makeLatheProfile(gongPts, 18);
    gongGeo.rotateX(Math.PI * 0.5);
    const gongMesh = markNamedPart(makeMesh('volcanic_war_gong', gongGeo, matBronze));
    gongMesh.position.set(gongCenterX, gongY, 0);
    animGroup.add(gongMesh);
    gongGeo.dispose();

    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`gong_chain_${dx > 0 ? 'o' : 'i'}`, [gongCenterX + dx, gongArmY, 0], [gongCenterX + dx, gongY + 0.32 * S, 0], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    const gongSigilMat = makeCanvasDecal('mat_vg_gong_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A2616';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bronze;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.45, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('gong_sigil_front', gongMesh, gongSigilMat, [0.54 * S, 0.54 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

    const rockBase = makeMesh('asym_volcanic_outcrop', makeFaceted(makeSmoothBlob(0.54 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.15 })), matBasalt);
    placeOnPlinth(rockBase, plinth, { xRatio: -0.88, zRatio: -0.58, margin: 0.08 * S, embed: 0.10 * S });
    animGroup.add(rockBase);

    const shardSpecs = [
        [0.0, 1.32 * S, 0.22 * S, -0.18, 0.14],
        [0.24 * S, 0.92 * S, 0.17 * S, -0.32, -0.22],
        [-0.22 * S, 0.76 * S, 0.15 * S, 0.24, 0.28]
    ];
    for (const [si, [dx, sh, sr, rz, rx]] of shardSpecs.entries()) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(sr, sh, 5)));
        const shard = makeMesh(`asym_obsidian_shard_${si + 1}`, sGeo, si === 1 ? matMagma : matObsidian, si !== 1);
        shard.position.set(rockBase.position.x + dx, L.plinthH + sh * 0.42, rockBase.position.z + (si - 1) * 0.14 * S);
        shard.rotation.set(rx + (rand() - 0.5) * 0.08, rand() * Math.PI, rz);
        animGroup.add(shard);
        sGeo.dispose();
    }

    // 7. Sockets & Open-Arch Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.causewayTopY, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['character_npc', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.lintelTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_gate_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pylonMeshes.l, { name: 'col_gate_pylon_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pylonMeshes.r, { name: 'col_gate_pylon_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([archMesh, lintelCrown], { name: 'col_gate_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}