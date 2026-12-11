// Asset: shield_spire | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Armored octagonal tower defense Shield Spire with rotary gyroscopic emitter rings and faceted Aegis crystal core.
// Rig: rotary_mechanism (turret_yaw_pivot -> ring_outer_pivot, ring_inner_pivot, core_pivot) | Vinyl-chibi diorama proportions.

export const meta = {
    id: 'shield_spire',
    name: 'Shield Spire',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_tower', 'energy_shield_emitter', 'rotating_rings', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower_defense', 'shield', 'spire', 'defense_tower', 'energy', 'turret', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cobalt', options: ['aegis_cobalt', 'citadel_ivory', 'bastion_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.6, step: 0.05 },
        hasEmitterFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Cobalt Spire', values: { colorway: 'aegis_cobalt', accentColor: '', spireHeight: 5.4, hasEmitterFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Relay Spire', values: { colorway: 'aegis_cobalt', accentColor: '', spireHeight: 4.4, hasEmitterFins: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Grand Bastion', values: { colorway: 'citadel_ivory', accentColor: '', spireHeight: 6.6, hasEmitterFins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Spire', values: { colorway: 'bastion_obsidian', accentColor: '#00E5FF', spireHeight: 5.95, hasEmitterFins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Sentinel Spire', values: { colorway: 'citadel_ivory', accentColor: '#FF9E2C', spireHeight: 4.95, hasEmitterFins: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['laser_turret_tower', 'tesla_coil_spire', 'barrier_wall_module', 'energy_relay_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cobalt', 'citadel_ivory', 'bastion_obsidian'], 'aegis_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 4.4, 6.6, 5.4);
    const hasEmitterFins = options.hasEmitterFins !== undefined ? Boolean(options.hasEmitterFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasEmitterFins, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aegis_cobalt: { stone: '#687382', armor: '#2E5FA8', trim: '#DCE4EE', metal: '#3B4350', brass: '#D4A24C', glow: '#00E5FF' },
        citadel_ivory: { stone: '#7C7A72', armor: '#E8E2D6', trim: '#C69948', metal: '#434A54', brass: '#D8A64A', glow: '#FF9E2C' },
        bastion_obsidian: { stone: '#4A505C', armor: '#2E3440', trim: '#8A96A8', metal: '#242933', brass: '#C7923E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = spireHeight * S;
    const plinthH = 0.34 * S;
    const deckH = 0.24 * S;
    const deckTopY = plinthH + deckH - 0.02 * S;
    const shaftH = totalH * 0.44;
    const collarY = deckTopY + shaftH - 0.03 * S;
    const collarH = 0.28 * S;
    const yawPivotY = collarY + collarH;
    const crownH = totalH - yawPivotY;

    const L = strictLayout({
        S,
        totalH,
        plinthH,
        deckH,
        deckTopY,
        shaftH,
        collarY,
        collarH,
        yawPivotY,
        crownH,
        rPlinthBase: 1.68 * S,
        rPlinthTop: 1.54 * S,
        rDeckBase: 1.40 * S,
        rDeckTop: 1.32 * S,
        rShaftBot: 0.94 * S,
        rShaftWaist: 0.66 * S,
        rShaftTop: 0.74 * S,
        rCollar: 0.84 * S,
        rTurntable: 0.76 * S,
        rCrown: 0.88 * S,
        coreLocalY: crownH * 0.48,
        crownTopLocalY: crownH * 0.96,
        rCore: 0.34 * S,
        coreHalfH: crownH * 0.26,
        rOuterRing: 1.04 * S,
        rInnerRing: 0.72 * S,
        hasEmitterFins: hasEmitterFins ? 1 : 0
    });

    const matStone = makeMat('mat_spire_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_spire_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_spire_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.06
    });
    const matMetal = makeMat('mat_spire_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_spire_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_spire_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_spire_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.82, 1.24] });

    const matEmblem = makeCanvasDecal('mat_spire_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: '#1E2530', primaryColor: pal.brass, accentColor: glowHex
        });
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.30);
        ctx2d.lineTo(w * 0.74, h * 0.64);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.26, h * 0.64);
        ctx2d.lineTo(w * 0.22, h * 0.30);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AEGIS', w * 0.5, h * 0.50, w * 0.44);
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_spire_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.75, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SHD', w * 0.5, h * 0.78, w * 0.38);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_stone) matByName.mat_spire_stone.color.set(p.stone);
        if (matByName.mat_spire_armor) matByName.mat_spire_armor.color.set(p.armor);
        if (matByName.mat_spire_trim) matByName.mat_spire_trim.color.set(p.trim);
        if (matByName.mat_spire_metal) matByName.mat_spire_metal.color.set(p.metal);
        if (matByName.mat_spire_brass) matByName.mat_spire_brass.color.set(p.brass);
        if (matByName.mat_spire_core) {
            matByName.mat_spire_core.color.set(g);
            setDayEmissive(matByName.mat_spire_core, g, 0.38);
            setNightEmissive(matByName.mat_spire_core, g, 1.65);
        }
        if (matByName.mat_spire_emblem) {
            setDayEmissive(matByName.mat_spire_emblem, g, 0.14);
            setNightEmissive(matByName.mat_spire_emblem, g, 0.85);
        }
        if (matByName.mat_spire_gauge) {
            setDayEmissive(matByName.mat_spire_gauge, g, 0.12);
            setNightEmissive(matByName.mat_spire_gauge, g, 0.72);
        }
    });

    // ---- 1. Tiered Octagonal Plinth & Grounded Deck ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBase, 0],
        [L.rPlinthBase, L.plinthH * 0.42],
        [L.rPlinthTop, L.plinthH * 0.86],
        [L.rPlinthTop - 0.05 * S, L.plinthH],
        [0, L.plinthH]
    ], 8, null, 38));
    const plinthMesh = markNamedPart(makeMesh('spire_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDeckBase, 0],
        [L.rDeckBase, L.deckH * 0.55],
        [L.rDeckTop, L.deckH],
        [0, L.deckH]
    ], 8, null, 38));
    const deckMesh = markNamedPart(makeMesh('spire_plinth_deck', deckGeo, matArmor));
    deckMesh.position.y = L.plinthH - 0.02 * S;
    deckMesh.rotation.y = Math.PI / 8;
    animGroup.add(deckMesh);

    const deckRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDeckBase + 0.04 * S, 0],
        [L.rDeckBase + 0.04 * S, 0.07 * S],
        [L.rDeckTop + 0.02 * S, 0.10 * S],
        [0, 0.10 * S]
    ], 8, null, 36));
    const deckRim = makeMesh('spire_deck_trim_ring', deckRimGeo, matTrim);
    deckRim.position.y = L.plinthH + 0.02 * S;
    deckRim.rotation.y = Math.PI / 8;
    animGroup.add(deckRim);

    // ---- 2. Main Tapered Octagonal Tower Shaft ----
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 0.96, L.shaftH * 0.22],
        [L.rShaftWaist, L.shaftH * 0.68],
        [L.rShaftTop, L.shaftH * 0.92],
        [L.rShaftTop - 0.04 * S, L.shaftH],
        [0, L.shaftH]
    ], 8, null, 36));
    const shaftMesh = markNamedPart(makeMesh('spire_main_shaft', shaftGeo, matStone));
    shaftMesh.position.y = L.deckTopY - 0.03 * S;
    shaftMesh.rotation.y = Math.PI / 8;
    animGroup.add(shaftMesh);

    const bandMidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftWaist + 0.12 * S, 0],
        [L.rShaftWaist + 0.15 * S, 0.09 * S],
        [L.rShaftWaist + 0.12 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 8, null, 36));
    const bandMid = makeMesh('spire_shaft_collar_mid', bandMidGeo, matTrim);
    bandMid.position.y = L.deckTopY + L.shaftH * 0.60;
    bandMid.rotation.y = Math.PI / 8;
    animGroup.add(bandMid);

    // 4 Sloped Armored Corner Buttresses (clamped strictly inside rPlinthTop)
    const buttressH = L.shaftH * 0.72;
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.44 * S, 0],
        [1.22 * S, 0],
        [1.18 * S, 0.34 * S],
        [0.84 * S, buttressH * 0.68],
        [0.64 * S, buttressH],
        [0.44 * S, buttressH]
    ], 0.28 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S }));
    const kneePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.24 * S, 0.03 * S, 2, 2.4));
    const boltGeo = makeRoundedBox(0.09 * S, 0.09 * S, 0.06 * S, 0.02 * S, 1, 2.4);

    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const bGroup = new THREE.Group();
        bGroup.position.set(0, L.deckTopY - 0.02 * S, 0);
        bGroup.rotation.y = ang;
        const buttress = makeMesh(`spire_buttress_${i}`, buttressGeo, matArmor);
        const knee = makeMesh(`spire_buttress_knee_${i}`, kneePlateGeo, matTrim);
        knee.position.set(0, 0.36 * S, 1.06 * S);
        knee.rotation.x = -0.34;
        const bolt = makeMesh(`spire_buttress_bolt_${i}`, boltGeo, matBrass);
        bolt.position.set(0, 0.39 * S, 1.17 * S);
        bolt.rotation.x = -0.34;
        bGroup.add(buttress, knee, bolt);
        animGroup.add(bGroup);
    }
    buttressGeo.dispose(); kneePlateGeo.dispose();

    // ---- 3. Front Recessed Armored Service Hatch + Emblem Decal (+Z) ----
    const hatchH = 0.94 * S;
    const hatchW = 0.68 * S;
    const hatchD = 0.22 * S;
    const hatchRecess = 0.09 * S;
    const hatchY = L.deckTopY + L.shaftH * 0.34;
    const shaftOuterAtHatchBot = L.rShaftBot * Math.cos(Math.PI / 8);
    const hatchZ = shaftOuterAtHatchBot + hatchD * 0.5 - 0.04 * S;
    const hatchMesh = markNamedPart(makeMesh(
        'spire_front_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, hatchRecess, 0.02 * S),
        matMetal
    ));
    hatchMesh.position.set(0, hatchY, hatchZ);
    animGroup.add(hatchMesh);

    mountSurfaceDecal('spire_shield_emblem', hatchMesh, matEmblem, [0.46 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const hatchCanopy = makeMesh('spire_hatch_brow', bakeConvexEdgeHighlight(makeRoundedBox(hatchW + 0.12 * S, 0.12 * S, 0.28 * S, 0.03 * S, 2, 2.4)), matTrim);
    hatchCanopy.position.set(0, hatchY + hatchH * 0.5 + 0.04 * S, hatchZ + 0.04 * S);
    animGroup.add(hatchCanopy);

    // ---- 4. Rear Cooling Vent & Twin Conduit Pipes (-Z for back_34 polish) ----
    const rearVent = markNamedPart(makeMesh(
        'spire_rear_vent',
        makeRecessedPanel(0.66 * S, 0.84 * S, 0.20 * S, 0.08 * S, 0.08 * S, 0.018 * S, { upAxis: '-z' }),
        matMetal
    ));
    rearVent.position.set(0, hatchY + 0.04 * S, -(shaftOuterAtHatchBot + 0.06 * S));
    animGroup.add(rearVent);

    for (const sx of [-1, 1]) {
        const px = sx * 0.22 * S;
        const pz = -(shaftOuterAtHatchBot + 0.12 * S);
        makeStrutBetween(`spire_rear_pipe_${sx > 0 ? 'l' : 'r'}`, [px, L.deckTopY - 0.02 * S, pz], [px, L.collarY + 0.06 * S, -(L.rShaftTop * 0.92 + 0.06 * S)], 0.042 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 5. Hero Asymmetric Plinth Capacitor Unit (+X, strictly below yawPivotY) ----
    const capX = 1.02 * S;
    const capZ = 0.06 * S;
    const capW = 0.44 * S;
    const capH = 0.62 * S;
    const capD = 0.50 * S;
    const capBox = markNamedPart(makeMesh('spire_capacitor_box', bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capD, 0.05 * S, 2, 2.4)), matArmor));
    capBox.position.set(capX, L.deckTopY + capH * 0.5 - 0.02 * S, capZ);
    animGroup.add(capBox);

    const capLid = makeMesh('spire_capacitor_lid', bakeConvexEdgeHighlight(makeRoundedBox(capW + 0.06 * S, 0.10 * S, capD + 0.06 * S, 0.025 * S, 2, 2.5)), matTrim);
    capLid.position.set(capX, L.deckTopY + capH + 0.02 * S, capZ);
    animGroup.add(capLid);

    const capCoilGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.08 * S], [0.07 * S, 0.11 * S],
        [0.10 * S, 0.16 * S], [0.06 * S, 0.22 * S], [0.09 * S, 0.28 * S], [0, 0.34 * S]
    ], lodSeg(12, 8), null, 34);
    const capCoil = makeMesh('spire_capacitor_coil', capCoilGeo, matBrass);
    capCoil.position.set(capX, L.deckTopY + capH + 0.05 * S, capZ);
    animGroup.add(capCoil);

    const gaugeBezel = makeMesh('spire_gauge_bezel', makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.05 * S], [0.13 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(16, 10)), matBrass);
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(capX, L.deckTopY + capH * 0.54, capZ + capD * 0.5 - 0.01 * S);
    animGroup.add(gaugeBezel);

    mountSurfaceDecal('spire_pressure_gauge', gaugeBezel, matGauge, [0.23 * S, 0.23 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const cablePts = [
        [capX - 0.12 * S, L.deckTopY + capH * 0.72, capZ],
        [capX - 0.20 * S, L.deckTopY + capH * 1.08, capZ],
        [L.rShaftWaist + 0.12 * S, L.deckTopY + L.shaftH * 0.56, capZ],
        [L.rShaftWaist - 0.04 * S, L.deckTopY + L.shaftH * 0.62, capZ]
    ];
    const powerCable = makeMesh('spire_power_cable', makeTaperedTube(cablePts, 0.055 * S, lodSeg(14, 10), lodSeg(8, 6)), matMetal);
    animGroup.add(powerCable);

    // Optional Secondary Asymmetric Diagnostic Pedestal (-X when hasEmitterFins is true)
    if (hasEmitterFins) {
        const diagX = -1.04 * S;
        const diagZ = -0.04 * S;
        const diagBase = makeMesh('spire_diag_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.52 * S, 0.42 * S, 0.045 * S, 2, 2.4)), matMetal);
        diagBase.position.set(diagX, L.deckTopY + 0.24 * S, diagZ);
        const diagGlow = makeMesh('spire_diag_status_bar', makeRoundedBox(0.06 * S, 0.14 * S, 0.24 * S, 0.015 * S, 1, 2.4), matCore, false);
        diagGlow.position.set(diagX - 0.18 * S, L.deckTopY + 0.34 * S, diagZ);
        animGroup.add(diagBase, diagGlow);
        makeStrutBetween('spire_diag_conduit', [diagX + 0.14 * S, L.deckTopY + 0.36 * S, diagZ], [-L.rShaftBot * 0.82, L.deckTopY + 0.42 * S, diagZ], 0.036 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 6. Upper Slew Bearing Collar ----
    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar, 0],
        [L.rCollar + 0.04 * S, L.collarH * 0.35],
        [L.rCollar, L.collarH * 0.78],
        [L.rTurntable + 0.02 * S, L.collarH],
        [0, L.collarH]
    ], lodSeg(16, 12), null, 34));
    const slewCollar = markNamedPart(makeMesh('spire_slew_collar', slewGeo, matMetal));
    slewCollar.position.y = L.collarY;
    animGroup.add(slewCollar);

    for (let b = 0; b < 8; b++) {
        const ang = (b / 8) * Math.PI * 2;
        const rBolt = L.rCollar + 0.02 * S;
        const rivet = makeMesh(`spire_slew_bolt_${b}`, boltGeo, matBrass);
        rivet.position.set(Math.sin(ang) * rBolt, L.collarY + L.collarH * 0.42, Math.cos(ang) * rBolt);
        rivet.rotation.y = ang;
        animGroup.add(rivet);
    }
    boltGeo.dispose();

    // ---- 7. Rotary Emitter Crown (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y' }
    }));

    const turntableGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.04 * S],
        [L.rTurntable, -0.04 * S],
        [L.rTurntable, 0.14 * S],
        [L.rTurntable * 0.86, 0.24 * S],
        [0, 0.24 * S]
    ], lodSeg(16, 12), null, 34));
    const turntable = markNamedPart(makeMesh('spire_crown_turntable', turntableGeo, matArmor));
    turretYawPivot.add(turntable);

    // Core pedestal Emitter Dish
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.18 * S],
        [0.44 * S, 0.18 * S],
        [0.52 * S, 0.30 * S],
        [0.36 * S, 0.34 * S],
        [0, 0.24 * S]
    ], lodSeg(16, 10), null, 34));
    const emitterDish = makeMesh('spire_emitter_dish', dishGeo, matMetal);
    turretYawPivot.add(emitterDish);

    const dishCoreGlow = makeMesh('spire_emitter_dish_glow', makeLatheProfile([
        [0, 0.24 * S], [0.24 * S, 0.24 * S], [0.20 * S, 0.30 * S], [0, 0.30 * S]
    ], lodSeg(12, 8)), matCore, false);
    turretYawPivot.add(dishCoreGlow);

    // 3 Sculpted Curved Containment Prongs uniting at Crown Halo Cap
    const prongPts = [
        [0, 0.10 * S, L.rTurntable * 0.78],
        [0, L.crownH * 0.26, L.rCrown * 0.96],
        [0, L.crownH * 0.62, L.rCrown * 0.90],
        [0, L.crownH * 0.88, 0.32 * S]
    ];
    const prongGeo = makeTaperedTube(prongPts, [0.13 * S, 0.11 * S, 0.095 * S, 0.08 * S], lodSeg(14, 10), lodSeg(8, 6), { profile: 'd_trim' });
    const nodeGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.12 * S, 0.03 * S, 1, 2.4);

    for (let p = 0; p < 3; p++) {
        const ang = (p / 3) * Math.PI * 2;
        const pGroup = new THREE.Group();
        pGroup.rotation.y = ang;
        const prong = makeMesh(`spire_containment_prong_${p}`, prongGeo, matArmor);
        const emitterNode = makeMesh(`spire_prong_node_${p}`, nodeGeo, matCore, false);
        emitterNode.position.set(0, L.crownH * 0.48, L.rCrown * 0.82);
        const brassClamp = makeMesh(`spire_prong_clamp_${p}`, makeRoundedBox(0.22 * S, 0.14 * S, 0.20 * S, 0.03 * S, 1, 2.4), matBrass);
        brassClamp.position.set(0, L.crownH * 0.24, L.rCrown * 0.94);
        pGroup.add(prong, emitterNode, brassClamp);
        turretYawPivot.add(pGroup);
    }
    prongGeo.dispose(); nodeGeo.dispose();

    // Crown Halo Cap + Apex Shield Beacon (top_down focal anchor)
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.46 * S, 0.10 * S],
        [0.32 * S, 0.22 * S],
        [0.16 * S, 0.28 * S],
        [0, 0.30 * S]
    ], lodSeg(12, 8), null, 34));
    const crownCap = markNamedPart(makeMesh('spire_crown_cap', capGeo, matTrim));
    crownCap.position.y = L.crownH * 0.84;
    turretYawPivot.add(crownCap);

    const apexBeacon = makeMesh('spire_apex_beacon', makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.16 * S, 0.10 * S], [0.06 * S, 0.24 * S], [0, 0.28 * S]
    ], lodSeg(10, 6)), matCore, false);
    apexBeacon.position.y = L.crownH * 0.84 + 0.24 * S;
    turretYawPivot.add(apexBeacon);

    // Optional 3 Swept Armored Shield-Projector Fins (hasEmitterFins structural knob)
    if (hasEmitterFins) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [L.rCrown * 0.84, L.crownH * 0.12],
            [L.rCrown * 1.46, L.crownH * 0.22],
            [L.rCrown * 1.56, L.crownH * 0.62],
            [L.rCrown * 1.24, L.crownH * 0.84],
            [L.rCrown * 0.92, L.crownH * 0.68]
        ], 0.14 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S }));
        const finStripGeo = makeRoundedBox(0.05 * S, L.crownH * 0.36, 0.07 * S, 0.015 * S, 1, 2.4);

        for (let f = 0; f < 3; f++) {
            const ang = (f / 3) * Math.PI * 2;
            const fGroup = new THREE.Group();
            fGroup.rotation.y = ang;
            const fin = makeMesh(`spire_emitter_fin_${f}`, finGeo, matArmor);
            const finGlow = makeMesh(`spire_fin_glow_${f}`, finStripGeo, matCore, false);
            finGlow.position.set(0, L.crownH * 0.44, L.rCrown * 1.50);
            finGlow.rotation.x = -0.18;
            makeStrutBetween(`spire_fin_strut_low_${f}`, [0, L.crownH * 0.22, L.rCrown * 0.86], [0, L.crownH * 0.24, L.rCrown * 1.18], 0.045 * S, matBrass, { parent: fGroup, embed: 0.03 * S });
            makeStrutBetween(`spire_fin_strut_hi_${f}`, [0, L.crownH * 0.64, L.rCrown * 0.86], [0, L.crownH * 0.66, L.rCrown * 1.16], 0.04 * S, matBrass, { parent: fGroup, embed: 0.03 * S });
            fGroup.add(fin, finGlow);
            turretYawPivot.add(fGroup);
        }
        finGeo.dispose(); finStripGeo.dispose();
    }

    // ---- 8. Outer & Inner Gyroscopic Shield Rings (ring_outer_pivot, ring_inner_pivot) ----
    const makeClosedRingGeo = (rMid, halfW, halfH, segs) => bakeConvexEdgeHighlight(makeLatheProfile([
        [rMid - halfW, -halfH],
        [rMid + halfW, -halfH * 0.72],
        [rMid + halfW, halfH * 0.72],
        [rMid - halfW, halfH],
        [rMid - halfW * 1.15, 0],
        [rMid - halfW, -halfH]
    ], segs, null, 34));

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.30, 0, 0.16] });
    const outerRingMesh = makeMesh('spire_gyro_outer_ring', makeClosedRingGeo(L.rOuterRing, 0.065 * S, 0.055 * S, lodSeg(24, 16)), matBrass);
    outerRingMesh.userData.allowFloat = true;
    ringOuterOffset.add(outerRingMesh);

    const ringNodeGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.025 * S, 1, 2.4);
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2;
        const rn = makeMesh(`spire_outer_ring_node_${k}`, ringNodeGeo, matCore, false);
        rn.position.set(Math.sin(ang) * L.rOuterRing, 0, Math.cos(ang) * L.rOuterRing);
        rn.rotation.y = ang;
        rn.userData.allowFloat = true;
        ringOuterOffset.add(rn);
    }
    ringNodeGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.38, 0, -0.22] });
    const innerRingMesh = makeMesh('spire_gyro_inner_ring', makeClosedRingGeo(L.rInnerRing, 0.048 * S, 0.042 * S, lodSeg(20, 14)), matTrim);
    innerRingMesh.userData.allowFloat = true;
    ringInnerOffset.add(innerRingMesh);

    // ---- 9. Faceted Energy Core Crystal & Glass Containment Shell (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'energy_core',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.8 }
    }));

    const crystalRawGeo = makeLatheProfile([
        [0, -L.coreHalfH],
        [L.rCore * 0.74, -L.coreHalfH * 0.32],
        [L.rCore, 0.02 * S],
        [L.rCore * 0.68, L.coreHalfH * 0.42],
        [0, L.coreHalfH]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRawGeo));
    const crystalMesh = markNamedPart(makeMesh('spire_core_crystal', crystalGeo, matCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    const glassShellGeo = makeLatheProfile([
        [0, -L.coreHalfH * 1.16],
        [L.rCore * 1.24, -L.coreHalfH * 0.36],
        [L.rCore * 1.32, 0],
        [L.rCore * 1.24, L.coreHalfH * 0.36],
        [0, L.coreHalfH * 1.16]
    ], lodSeg(16, 12));
    const glassShell = makeMesh('spire_core_glass_shell', glassShellGeo, matGlass, false);
    glassShell.userData.allowFloat = true;
    corePivot.add(glassShell);

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthBase * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.crownTopLocalY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', turretYawPivot, [0, L.coreLocalY, L.rCrown * 1.18], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [L.rShaftBot * 0.96, L.deckTopY + 0.42 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, deckMesh], { name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_spire_shaft', type: 'capsule', parentNode: animGroup,
        center: [0, L.deckTopY + L.shaftH * 0.5, 0], radius: L.rShaftBot * 0.92, height: L.shaftH, axis: 'y', layer: 'architecture'
    });
    addCollider({
        name: 'col_spire_emitter', type: 'sphere', parentNode: turretYawPivot,
        center: [0, L.coreLocalY, 0], radius: L.rOuterRing * 1.06, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}