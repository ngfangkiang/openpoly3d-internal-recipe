// Asset: volcanic_throne | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped basalt dais with magma fissures, sculpted obsidian throne, crown spires, and asymmetric volcanic shrine accents.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'volcanic_throne',
    name: 'Volcanic Obsidian Throne',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['throne_seat', 'landmark_dais', 'night_glow', 'equippable_sockets'],
    sceneTags: ['throne', 'volcanic', 'obsidian', 'lava', 'dais', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_obsidian', options: ['magma_obsidian', 'ashen_gold', 'abyssal_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        throneWidth: { type: 'number', group: 'proportion', default: 1.35, min: 1.10, max: 1.65, step: 0.05 },
        crownHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.85, step: 0.10 },
        hasBraziersAndSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Magma Obsidian Throne',
            values: { colorway: 'magma_obsidian', accentColor: '', throneWidth: 1.35, crownHeight: 2.35, hasBraziersAndSpire: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Basalt Seat',
            values: { colorway: 'ashen_gold', accentColor: '', throneWidth: 1.10, crownHeight: 1.95, hasBraziersAndSpire: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign Caldera Throne',
            values: { colorway: 'magma_obsidian', accentColor: '#FF6A1A', throneWidth: 1.65, crownHeight: 2.85, hasBraziersAndSpire: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Molten Night Vigil',
            values: { colorway: 'abyssal_ember', accentColor: '#FF4500', throneWidth: 1.40, crownHeight: 2.45, hasBraziersAndSpire: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ashen Hall Dais',
            values: { colorway: 'ashen_gold', accentColor: '#FF9E2C', throneWidth: 1.55, crownHeight: 2.25, hasBraziersAndSpire: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['volcanic_lava_brazier', 'obsidian_rune_obelisk', 'magma_forge_anvil', 'volcanic_basalt_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_obsidian', 'ashen_gold', 'abyssal_ember'], 'magma_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const throneWidth = clamp(options.throneWidth, 1.10, 1.65, 1.35);
    const crownHeight = clamp(options.crownHeight, 1.95, 2.85, 2.35);
    const hasBraziersAndSpire = options.hasBraziersAndSpire !== undefined ? Boolean(options.hasBraziersAndSpire) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, throneWidth, crownHeight, hasBraziersAndSpire, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        magma_obsidian: {
            basalt: '#3E424B', obsidian: '#20232A', bronze: '#C48A3B',
            velvet: '#8F2430', lava: '#FF5E1A', crystal: '#FF7B29'
        },
        ashen_gold: {
            basalt: '#565A62', obsidian: '#2D313A', bronze: '#D9A74A',
            velvet: '#5A2A3B', lava: '#FF9E2C', crystal: '#FFB84D'
        },
        abyssal_ember: {
            basalt: '#303440', obsidian: '#181B24', bronze: '#9E7448',
            velvet: '#6A1E3D', lava: '#FF3B6B', crystal: '#FF5588'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_obsidian;
    const lavaHex = resolveHex(accentColor, pal.lava);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const daisW = (throneWidth + 1.65) * S;
    const daisD = 2.65 * S;
    const daisH1 = 0.24 * S;
    const daisH2 = 0.20 * S;
    const daisTopY = daisH1 + daisH2 - 0.015 * S;
    const throneW = throneWidth * S;
    const throneD = 1.06 * S;
    const seatBaseH = 0.44 * S;
    const cushionH = 0.13 * S;
    const seatTopY = daisTopY + seatBaseH + cushionH - 0.02 * S;
    const backH = crownHeight * S;
    const backZ = -0.36 * S;
    const armW = 0.24 * S;
    const armH = 0.48 * S;
    const armD = 0.94 * S;

    const L = strictLayout({
        S,
        daisW, daisD, daisH1, daisH2, daisTopY,
        throneW, throneD, seatBaseH, cushionH, seatTopY,
        backH, backZ, armW, armH, armD,
        hasBraziersAndSpire: hasBraziersAndSpire ? 1 : 0,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.38),
        rBrazierBase: 0.21 * S,
        rBrazierBowl: 0.25 * S,
        rRivet: 0.024 * S
    });

    const matBasalt = makeMat('mat_throne_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03,
        weathering: 'subtle', aoBottom: 0.56, aoTop: 1.02
    });
    const matObsidian = makeMat('mat_throne_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.34, metalness: 0.14,
        hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.18,
        microKind: 'stone', normalScale: 0.35
    });
    const matBronze = makeMat('mat_throne_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLava = makeMat('mat_throne_lava', 'emissive_core', {
        color: lavaHex, roughness: 0.16, metalness: 0.05,
        emissive: lavaHex, emissiveIntensity: nightMode ? 1.65 : 0.52,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.52,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_throne_crystal', 'glass_clear', {
        color: crystalHex, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.86, depthWrite: false,
        emissive: crystalHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.20,
        nightEmissive: crystalHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matLava, { pulseHz: 0.45, pulseAmpRange: [0.86, 1.14] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_obsidian;
        const lv = rHex(applied.accentColor, p.lava);
        const cr = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_throne_basalt) matByName.mat_throne_basalt.color.set(p.basalt);
        if (matByName.mat_throne_obsidian) matByName.mat_throne_obsidian.color.set(p.obsidian);
        if (matByName.mat_throne_bronze) matByName.mat_throne_bronze.color.set(p.bronze);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_lava) {
            matByName.mat_throne_lava.color.set(lv);
            setDayEmissive(matByName.mat_throne_lava, lv, 0.52);
            setNightEmissive(matByName.mat_throne_lava, lv, 1.65);
        }
        if (matByName.mat_throne_crystal) {
            matByName.mat_throne_crystal.color.set(cr);
            setDayEmissive(matByName.mat_throne_crystal, cr, 0.20);
            setNightEmissive(matByName.mat_throne_crystal, cr, 0.95);
        }
    });

    // ---- 1. Stepped Volcanic Basalt Dais & Magma Channels ----
    const daisBase = markNamedPart(makeMesh(
        'throne_dais_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH1, L.daisD, 0.08 * S, 2, L.smoothness, 0.96)),
        matBasalt
    ));
    daisBase.position.set(0, L.daisH1 * 0.5, 0);
    animGroup.add(daisBase);

    const daisMidW = L.daisW - 0.52 * S;
    const daisMidD = L.daisD - 0.54 * S;
    const daisMid = markNamedPart(makeMesh(
        'throne_dais_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(daisMidW, L.daisH2, daisMidD, 0.06 * S, 2, L.smoothness, 0.95)),
        matBasalt
    ));
    daisMid.position.set(0, L.daisH1 + L.daisH2 * 0.5 - 0.015 * S, -0.06 * S);
    animGroup.add(daisMid);

    // Front entry steps strictly inside dais_base footprint
    const step1 = markNamedPart(makeMesh(
        'dais_step_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.throneW * 0.92, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.45)),
        matBasalt
    ));
    step1.position.set(0, L.daisH1 + 0.055 * S, daisMidD * 0.5 + 0.10 * S);
    const stepTrim = makeMesh(
        'dais_step_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.throneW * 0.86, 0.036 * S, 0.05 * S, 0.01 * S, 1, 2.5)),
        matBronze
    );
    stepTrim.position.set(0, L.daisH1 + 0.115 * S, daisMidD * 0.5 + 0.26 * S);
    animGroup.add(step1, stepTrim);

    // Flanking recessed magma channels on dais_mid
    const trenchLen = daisMidD * 0.66;
    const trenchGeo = makeRecessedPanel(0.22 * S, 0.06 * S, trenchLen, 0.04 * S, 0.042 * S, 0.01 * S, { upAxis: '+y' });
    const lavaStripGeo = makeRoundedBox(0.11 * S, 0.022 * S, trenchLen - 0.11 * S, 0.006 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * (daisMidW * 0.5 - 0.18 * S);
        const trench = makeMesh(`dais_magma_trench_${tag}`, trenchGeo, matObsidian);
        trench.position.set(tx, L.daisTopY - 0.012 * S, -0.06 * S);
        const strip = makeMesh(`dais_magma_core_${tag}`, lavaStripGeo, matLava, false);
        strip.position.set(tx, L.daisTopY + 0.002 * S, -0.06 * S);
        animGroup.add(trench, strip);
    }
    trenchGeo.dispose();
    lavaStripGeo.dispose();

    // ---- 2. Throne Pedestal, Seat & Cushion ----
    const seatPlinth = markNamedPart(makeMesh(
        'throne_seat_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.throneW - 0.08 * S, L.seatBaseH, L.throneD - 0.06 * S, 0.05 * S, 2, 2.4, 0.94)),
        matBasalt
    ));
    seatPlinth.position.set(0, L.daisTopY + L.seatBaseH * 0.5 - 0.015 * S, 0.02 * S);
    animGroup.add(seatPlinth);

    const seatDeck = markNamedPart(makeMesh(
        'throne_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.throneW + 0.04 * S, 0.085 * S, L.throneD + 0.04 * S, 0.025 * S, 2, 2.45)),
        matObsidian
    ));
    seatDeck.position.set(0, L.daisTopY + L.seatBaseH - 0.02 * S, 0.03 * S);
    animGroup.add(seatDeck);

    const frontApron = markNamedPart(makeMesh(
        'throne_front_apron',
        makeRecessedPanel(L.throneW * 0.64, L.seatBaseH * 0.68, 0.08 * S, 0.045 * S, 0.042 * S, 0.012 * S),
        matObsidian
    ));
    frontApron.position.set(0, L.daisTopY + L.seatBaseH * 0.48 - 0.015 * S, L.throneD * 0.5 - 0.005 * S);
    animGroup.add(frontApron);

    const cushionW = L.throneW - L.armW * 2 - 0.04 * S;
    const cushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(cushionW, L.cushionH, L.throneD * 0.72, 0.055 * S, 3, 2.2),
        matVelvet
    ));
    cushion.position.set(0, L.seatTopY - L.cushionH * 0.35, 0.07 * S);
    animGroup.add(cushion);

    const seatTrimFront = makeMesh(
        'throne_seat_bronze_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(cushionW + 0.06 * S, 0.038 * S, 0.045 * S, 0.012 * S, 1, 2.5)),
        matBronze
    );
    seatTrimFront.position.set(0, L.daisTopY + L.seatBaseH - 0.01 * S, L.throneD * 0.5 + 0.055 * S);
    animGroup.add(seatTrimFront);

    // ---- 3. Sculpted Obsidian Armrests & Bronze Finials ----
    const armPts = [
        [-L.armD * 0.48, 0],
        [L.armD * 0.42, 0],
        [L.armD * 0.50, L.armH * 0.76],
        [L.armD * 0.38, L.armH],
        [-L.armD * 0.44, L.armH * 0.94],
        [-L.armD * 0.50, L.armH * 0.55]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.armW, 0.024 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.01 * S], [0.082 * S, 0.05 * S],
        [0.052 * S, 0.11 * S], [0.022 * S, 0.15 * S], [0, 0.165 * S]
    ], 10);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.throneW * 0.5 - L.armW * 0.42);
        const arm = markNamedPart(makeMesh(`throne_armrest_${tag}`, armGeo, matObsidian));
        arm.position.set(ax, L.daisTopY + L.seatBaseH - 0.04 * S, 0.02 * S);
        animGroup.add(arm);

        const armCap = makeMesh(
            `throne_arm_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.04 * S, 0.065 * S, L.armD * 0.88, 0.02 * S, 2, 2.4)),
            matBronze
        );
        armCap.position.set(ax, L.daisTopY + L.seatBaseH + L.armH - 0.04 * S, 0.03 * S);
        animGroup.add(armCap);

        const finial = makeMesh(`throne_arm_finial_${tag}`, finialGeo, matBronze);
        finial.position.set(ax, L.daisTopY + L.seatBaseH + L.armH - 0.01 * S, L.armD * 0.40);
        finial.rotation.x = 0.28;
        animGroup.add(finial);

        const armCore = makeMesh(
            `throne_arm_ember_${tag}`,
            makeRoundedBox(0.035 * S, 0.14 * S, 0.36 * S, 0.008 * S, 1, 2.5),
            matLava, false
        );
        armCore.position.set(ax + sgn * (L.armW * 0.5 + 0.004 * S), L.daisTopY + L.seatBaseH + L.armH * 0.44, 0.04 * S);
        animGroup.add(armCore);

        for (let r = 0; r < 3; r++) {
            const riv = makeMesh(`arm_rivet_${tag}_${r + 1}`, rivetGeo, matBronze);
            riv.position.set(ax + sgn * (L.armW * 0.5 + 0.012 * S), L.daisTopY + L.seatBaseH + L.armH * 0.78, -0.22 * S + r * 0.26 * S);
            animGroup.add(riv);
        }
    }
    armGeo.dispose();
    finialGeo.dispose();
    rivetGeo.dispose();

    // ---- 4. High Obsidian Backrest, Sigil & Volcanic Crown Spires ----
    const backGroup = makeGroup('throne_backrest_group');
    backGroup.position.set(0, L.daisTopY + L.seatBaseH - 0.06 * S, L.backZ);
    backGroup.rotation.x = -0.07;
    animGroup.add(backGroup);

    const backSlabW = L.throneW * 0.88;
    const backSlabD = 0.28 * S;
    const backSlab = markNamedPart(makeMesh(
        'throne_backrest_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(backSlabW, L.backH * 0.78, backSlabD, 0.055 * S, 2, 2.4, 0.84)),
        matObsidian
    ));
    backSlab.position.set(0, L.backH * 0.39, 0);
    backGroup.add(backSlab);

    const backPanelW = backSlabW * 0.62;
    const backPanelH = L.backH * 0.54;
    const backRecess = markNamedPart(makeMesh(
        'throne_backrest_recess',
        makeRecessedPanel(backPanelW, backPanelH, 0.09 * S, 0.06 * S, 0.05 * S, 0.014 * S),
        matBasalt
    ));
    backRecess.position.set(0, L.backH * 0.42, backSlabD * 0.5 + 0.015 * S);
    backGroup.add(backRecess);

    const backVelvet = makeMesh(
        'throne_backrest_pad',
        makeRoundedBox(backPanelW * 0.72, backPanelH * 0.44, 0.05 * S, 0.02 * S, 2, 2.25),
        matVelvet
    );
    backVelvet.position.set(0, L.backH * 0.28, backSlabD * 0.5 + 0.03 * S);
    backGroup.add(backVelvet);

    const backVein = makeMesh(
        'throne_backrest_magma_vein',
        makeRoundedBox(0.065 * S, backPanelH * 0.34, 0.03 * S, 0.01 * S, 1, 2.5),
        matLava, false
    );
    backVein.position.set(0, L.backH * 0.56, backSlabD * 0.5 + 0.028 * S);
    backGroup.add(backVein);

    // 512px Volcanic Crest Decal on backrest upper medallion & front apron
    const sigilMat = makeCanvasDecal('mat_volcanic_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = '#1C1E24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = lavaHex;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rad * 0.62);
        ctx2d.lineTo(cx + rad * 0.36, cy + rad * 0.08);
        ctx2d.lineTo(cx, cy + rad * 0.56);
        ctx2d.lineTo(cx - rad * 0.36, cy + rad * 0.08);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = lavaHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rad * 0.34);
        ctx2d.lineTo(cx + rad * 0.16, cy + rad * 0.08);
        ctx2d.lineTo(cx, cy + rad * 0.28);
        ctx2d.lineTo(cx - rad * 0.16, cy + rad * 0.08);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.24,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const crestMedallion = makeMesh(
        'throne_crest_medallion',
        makeLatheProfile([[0, 0], [0.18 * S, 0], [0.18 * S, 0.032 * S], [0.155 * S, 0.044 * S], [0, 0.044 * S]], 16),
        matBronze
    );
    crestMedallion.rotation.x = Math.PI * 0.5;
    crestMedallion.position.set(0, L.backH * 0.58, backSlabD * 0.5 + 0.035 * S);
    backGroup.add(crestMedallion);

    mountSurfaceDecal('throne_crest_decal', crestMedallion, sigilMat, [0.27 * S, 0.27 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: backGroup
    });
    mountSurfaceDecal('throne_apron_decal', frontApron, sigilMat, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Sculpted bronze shoulder arch framing the crown
    const archPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = Math.PI * (0.12 + t * 0.76);
        archPts.push([
            Math.cos(ang) * (backSlabW * 0.52),
            L.backH * 0.62 + Math.sin(ang) * (L.backH * 0.22),
            0.03 * S
        ]);
    }
    const crownArch = markNamedPart(makeMesh(
        'throne_crown_arch',
        makeTaperedTube(archPts, [0.045 * S, 0.062 * S, 0.045 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }),
        matBronze
    ));
    backGroup.add(crownArch);

    // 7 Jagged Faceted Obsidian Crown Spires fanning upward
    const spireSpecs = [
        [0, 0.00, 0.00, 0.88, 0.22],
        [1, 0.22, -0.18, 0.68, 0.17],
        [2, -0.22, 0.18, 0.68, 0.17],
        [3, 0.42, -0.36, 0.54, 0.15],
        [4, -0.42, 0.36, 0.54, 0.15],
        [5, 0.56, -0.54, 0.42, 0.13],
        [6, -0.56, 0.54, 0.42, 0.13]
    ];
    for (const [idx, xFrac, rotZ, hMul, wBase] of spireSpecs) {
        const sH = L.backH * 0.52 * hMul;
        const sW = wBase * S;
        const pts = [
            [-sW * 0.5, 0],
            [sW * 0.5, 0],
            [sW * 0.36, sH * 0.56],
            [0, sH],
            [-sW * 0.36, sH * 0.56]
        ];
        const rawSpire = makeBeveledExtrude(pts, 0.11 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.008 * S });
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(rawSpire));
        const spire = markNamedPart(makeMesh(`throne_crown_spire_${idx}`, spireGeo, matObsidian));
        spire.position.set(xFrac * backSlabW, L.backH * 0.68 - Math.abs(xFrac) * 0.26 * S, -0.02 * S);
        spire.rotation.set(0, 0, rotZ);
        backGroup.add(spire);
    }

    // ---- 5. Rear 3/4 Polish: Spine Buttress, Recessed Magma Vent & Flying Struts ----
    const rearSpine = markNamedPart(makeMesh(
        'throne_rear_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.backH * 0.72, 0.24 * S, 0.04 * S, 2, 2.4, 0.78)),
        matBasalt
    ));
    rearSpine.position.set(0, L.backH * 0.36, -backSlabD * 0.5 - 0.07 * S);
    backGroup.add(rearSpine);

    const rearVent = markNamedPart(makeMesh(
        'throne_rear_magma_vent',
        makeRecessedPanel(backSlabW * 0.48, L.backH * 0.30, 0.09 * S, 0.045 * S, 0.05 * S, 0.012 * S),
        matObsidian
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.backH * 0.42, -backSlabD * 0.5 - 0.16 * S);
    backGroup.add(rearVent);

    const rearVentGlow = makeMesh(
        'throne_rear_vent_glow',
        makeRoundedBox(backSlabW * 0.34, L.backH * 0.20, 0.03 * S, 0.006 * S, 1, 2.5),
        matLava, false
    );
    rearVentGlow.position.set(0, L.backH * 0.42, -backSlabD * 0.5 - 0.175 * S);
    backGroup.add(rearVentGlow);

    for (let g = -1; g <= 1; g++) {
        const grateBar = makeMesh(
            `throne_rear_grate_${g + 2}`,
            makeRoundedBox(backSlabW * 0.42, 0.03 * S, 0.03 * S, 0.006 * S, 1, 2.5),
            matBronze
        );
        grateBar.position.set(0, L.backH * 0.42 + g * 0.11 * S, -backSlabD * 0.5 - 0.20 * S);
        backGroup.add(grateBar);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `throne_rear_buttress_${tag}`,
            [sgn * (backSlabW * 0.34), L.daisTopY + L.seatBaseH + L.backH * 0.44, L.backZ - 0.12 * S],
            [sgn * (backSlabW * 0.44), L.daisTopY - 0.01 * S, -daisMidD * 0.44],
            [0.055 * S, 0.085 * S],
            matBasalt,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // ---- 6. Structure Knob: Flanking Braziers + Hero Asymmetric Crystals & Rune Stele ----
    if (hasBraziersAndSpire) {
        const brazierBaseGeo = makeLatheProfile([
            [0, 0], [L.rBrazierBase, 0], [L.rBrazierBase * 0.88, 0.12 * S],
            [L.rBrazierBase * 0.56, 0.46 * S], [L.rBrazierBase * 0.72, 0.62 * S], [0, 0.62 * S]
        ], 10);
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [L.rBrazierBowl * 0.62, 0.02 * S], [L.rBrazierBowl, 0.18 * S],
            [L.rBrazierBowl * 0.84, 0.20 * S], [L.rBrazierBowl * 0.50, 0.07 * S], [0, 0.06 * S]
        ], 12);
        const emberGeo = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 17 }));

        const brazierX = Math.min(L.daisW * 0.5 - 0.34 * S, L.throneW * 0.5 + 0.46 * S);
        const brazierZ = Math.min(L.daisD * 0.5 - 0.36 * S, 0.68 * S);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * brazierX;
            const ped = markNamedPart(makeMesh(`volcanic_brazier_ped_${tag}`, brazierBaseGeo, matBasalt));
            ped.position.set(bx, L.daisH1 - 0.015 * S, brazierZ);
            const bowl = markNamedPart(makeMesh(`volcanic_brazier_bowl_${tag}`, brazierBowlGeo, matBronze));
            bowl.position.set(bx, L.daisH1 + 0.58 * S, brazierZ);
            const ember = makeMesh(`volcanic_brazier_ember_${tag}`, emberGeo, matLava, false);
            ember.position.set(bx, L.daisH1 + 0.71 * S, brazierZ);
            animGroup.add(ped, bowl, ember);

            for (let k = 0; k < 3; k++) {
                const a = (k / 3) * Math.PI * 2 + 0.35;
                makeStrutBetween(
                    `brazier_strut_${tag}_${k + 1}`,
                    [bx + Math.cos(a) * L.rBrazierBase * 0.72, L.daisH1 + 0.12 * S, brazierZ + Math.sin(a) * L.rBrazierBase * 0.72],
                    [bx + Math.cos(a) * L.rBrazierBowl * 0.86, L.daisH1 + 0.68 * S, brazierZ + Math.sin(a) * L.rBrazierBowl * 0.86],
                    0.018 * S, matBronze, { parent: animGroup, embed: 0.015 * S }
                );
            }
        }
        brazierBaseGeo.dispose();
        brazierBowlGeo.dispose();
        emberGeo.dispose();

        // Hero Asymmetry Left: Magma Crystal Cluster erupting on left-rear dais corner
        const crysX = L.daisW * 0.5 - 0.36 * S;
        const crysZ = -L.daisD * 0.5 + 0.42 * S;
        const outcrop = makeMesh(
            'asymmetric_basalt_outcrop',
            makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.1, seed: 42 })),
            matBasalt
        );
        outcrop.position.set(crysX, L.daisH1 + 0.05 * S, crysZ);
        animGroup.add(outcrop);

        const shardSpecs = [
            [1, 0, 0, 0.76 * S, 0.12 * S, 0.14, -0.22],
            [2, 0.12 * S, 0.09 * S, 0.52 * S, 0.095 * S, -0.18, -0.36],
            [3, -0.10 * S, -0.08 * S, 0.44 * S, 0.085 * S, 0.24, 0.18]
        ];
        for (const [si, dx, dz, sH, rHex, rx, rz] of shardSpecs) {
            const hexPts = [];
            for (let k = 0; k < 6; k++) {
                const a = (k / 6) * Math.PI * 2;
                hexPts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
            }
            const rawShard = makeLatheProfile([[0, 0], [rHex, 0.06 * S], [rHex * 0.82, sH * 0.72], [0, sH]], 6);
            const shard = markNamedPart(makeMesh(`asymmetric_magma_crystal_${si}`, makeFaceted(rawShard), matCrystal));
            shard.position.set(crysX + dx, L.daisH1 + 0.06 * S, crysZ + dz);
            shard.rotation.set(rx + (rand() - 0.5) * 0.05, rand() * Math.PI, rz + (rand() - 0.5) * 0.05);
            animGroup.add(shard);
        }

        // Hero Asymmetry Right: Tilted Obsidian Rune Stele on right-rear dais corner
        const steleGroup = makeGroup('asymmetric_stele_group');
        steleGroup.position.set(-(L.daisW * 0.5 - 0.38 * S), L.daisH1 - 0.02 * S, -L.daisD * 0.5 + 0.44 * S);
        steleGroup.rotation.set(-0.04, 0.34, 0.07);
        animGroup.add(steleGroup);

        const steleMesh = markNamedPart(makeMesh(
            'asymmetric_rune_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 1.18 * S, 0.16 * S, 0.03 * S, 2, 2.4, 0.80)),
            matObsidian
        ));
        steleMesh.position.set(0, 0.59 * S, 0);
        steleGroup.add(steleMesh);

        const runeDecalMat = makeCanvasDecal('mat_stele_runes', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = lavaHex;
            ctx2d.lineWidth = w * 0.055;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            const cx = w * 0.5;
            for (let row = 0; row < 3; row++) {
                const ry = h * (0.22 + row * 0.28);
                ctx2d.beginPath();
                ctx2d.moveTo(cx, ry - h * 0.09);
                ctx2d.lineTo(cx, ry + h * 0.09);
                ctx2d.moveTo(cx - w * 0.22, ry - h * 0.03);
                ctx2d.lineTo(cx, ry - h * 0.09);
                ctx2d.lineTo(cx + w * 0.22, ry - h * 0.03);
                if (row === 1) {
                    ctx2d.moveTo(cx - w * 0.18, ry + h * 0.04);
                    ctx2d.lineTo(cx + w * 0.18, ry + h * 0.04);
                }
                ctx2d.stroke();
            }
        }, {
            width: 256, height: 512, roughness: 0.25, metalness: 0.10,
            dayEmissive: lavaHex, dayEmissiveIntensity: 0.35,
            nightEmissive: lavaHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
        });
        mountSurfaceDecal('stele_rune_face', steleMesh, runeDecalMat, [0.20 * S, 0.78 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: steleGroup
        });
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.daisH1, L.daisD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.07 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('roof_mount', animGroup, [0, L.daisTopY + L.seatBaseH + L.backH * 1.12, L.backZ - 0.14 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([daisBase, daisMid], { name: 'col_throne_dais', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([seatPlinth, backGroup], { name: 'col_throne_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}