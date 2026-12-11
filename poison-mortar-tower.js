// Asset: poison_mortar_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Chunky vinyl-chibi alchemical poison mortar tower with 360° yaw, elevated pitch, recoil slide & glass venom vat.

export const meta = {
    id: 'poison_mortar_tower',
    name: 'Poison Mortar Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_yaw', 'barrel_pitch', 'recoil_slide', 'night_glow'],
    sceneTags: ['tower_defense', 'mortar', 'poison', 'alchemical', 'turret', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_alchemist', options: ['toxic_alchemist', 'plague_iron', 'swamp_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.8, max: 2.8, step: 0.25 },
        mortarCaliber: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasVatAndPump: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Toxic Alchemist',
            values: { colorway: 'toxic_alchemist', accentColor: '', towerHeight: 2.3, mortarCaliber: 1.0, hasVatAndPump: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Mortar',
            values: { colorway: 'plague_iron', accentColor: '', towerHeight: 1.8, mortarCaliber: 0.85, hasVatAndPump: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Plague Bastion',
            values: { colorway: 'swamp_brass', accentColor: '', towerHeight: 2.8, mortarCaliber: 1.2, hasVatAndPump: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Venom Siege',
            values: { colorway: 'toxic_alchemist', accentColor: '#76FF03', towerHeight: 2.3, mortarCaliber: 1.05, hasVatAndPump: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Heavy Spire',
            values: { colorway: 'plague_iron', accentColor: '#B388FF', towerHeight: 2.55, mortarCaliber: 1.15, hasVatAndPump: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['acid_sludge_projectile', 'alchemist_poison_vial', 'toxic_mire_hex_tile', 'ballista_watch_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        buildTelescopingPiston, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_alchemist', 'plague_iron', 'swamp_brass'], 'toxic_alchemist');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 1.8, 2.8, 2.3);
    const mortarCaliber = clamp(options.mortarCaliber, 0.85, 1.2, 1.0);
    const hasVatAndPump = options.hasVatAndPump !== undefined ? Boolean(options.hasVatAndPump) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, mortarCaliber, hasVatAndPump, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        toxic_alchemist: { stone: '#68717C', trimStone: '#454C56', iron: '#343B44', brass: '#D4A24C', wood: '#7A5230', poison: '#76FF03', glass: '#A7F3D0' },
        plague_iron: { stone: '#575E68', trimStone: '#383E47', iron: '#2A2F38', brass: '#B89B6A', wood: '#5E3E26', poison: '#B388FF', glass: '#D8B4FE' },
        swamp_brass: { stone: '#6D7366', trimStone: '#4B5246', iron: '#3B423D', brass: '#C9933B', wood: '#6E4A2A', poison: '#AEEA00', glass: '#CCFBF1' }
    };
    const pal = PALETTES[colorway] || PALETTES.toxic_alchemist;
    const poisonHex = resolveHex(accentColor, pal.poison);

    const plinthH1 = 0.24 * S;
    const plinthH2 = 0.16 * S;
    const plinthTopY = plinthH1 + plinthH2 - 0.02 * S;
    const shaftH = towerHeight * S;
    const crownBaseY = plinthTopY + shaftH - 0.06 * S;
    const crownH = 0.28 * S;
    const deckTopY = crownBaseY + crownH;
    const yawPivotY = deckTopY + 0.10 * S;

    const L = strictLayout({
        S,
        plinthW1: 3.15 * S,
        plinthH1,
        plinthW2: 2.55 * S,
        plinthH2,
        plinthTopY,
        shaftW: 1.78 * S,
        shaftH,
        shaftTaper: 0.90,
        crownW: 2.18 * S,
        crownBaseY,
        crownH,
        deckTopY,
        yawPivotY,
        rSlew: 0.86 * S,
        rTurntable: 0.78 * S,
        turntableH: 0.18 * S,
        trunnionOffsetY: 0.46 * S,
        cradleHalfW: 0.42 * S * mortarCaliber,
        rBreech: 0.34 * S * mortarCaliber,
        rMuzzle: 0.42 * S * mortarCaliber,
        barrelLen: 1.38 * S * mortarCaliber,
        recoilStroke: 0.20 * S,
        rVat: 0.30 * S,
        vatH: 0.96 * S,
        rFlask: 0.12 * S,
        rShell: 0.13 * S
    });

    const matStone = makeMat('mat_pmt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrimStone = makeMat('mat_pmt_trim_stone', 'secondary_trim', {
        color: pal.trimStone, roughness: 0.82, metalness: 0.05, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pmt_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_pmt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_pmt_slew_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matWood = makeMat('mat_pmt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_pmt_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide, renderOrder: 3
    });
    const matPoison = makeMat('mat_pmt_poison', 'emissive_core', {
        color: poisonHex, roughness: 0.14, metalness: 0.08,
        emissive: poisonHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: poisonHex, dayEmissiveIntensity: 0.34,
        nightEmissive: poisonHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matPoison, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_alchemist;
        const g = rHex(applied.accentColor, p.poison);
        if (matByName.mat_pmt_stone) matByName.mat_pmt_stone.color.set(p.stone);
        if (matByName.mat_pmt_trim_stone) matByName.mat_pmt_trim_stone.color.set(p.trimStone);
        if (matByName.mat_pmt_iron) matByName.mat_pmt_iron.color.set(p.iron);
        if (matByName.mat_pmt_brass) matByName.mat_pmt_brass.color.set(p.brass);
        if (matByName.mat_pmt_slew_gear) matByName.mat_pmt_slew_gear.color.set(p.brass);
        if (matByName.mat_pmt_wood) matByName.mat_pmt_wood.color.set(p.wood);
        if (matByName.mat_pmt_glass) matByName.mat_pmt_glass.color.set(p.glass);
        if (matByName.mat_pmt_poison) {
            matByName.mat_pmt_poison.color.set(g);
            setDayEmissive(matByName.mat_pmt_poison, g, 0.34);
            setNightEmissive(matByName.mat_pmt_poison, g, 1.55);
        }
    });

    const matHazardBadge = makeCanvasDecal('mat_pmt_hazard_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = poisonHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.20, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#232830';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.42, h * 0.42, w * 0.045, 0, Math.PI * 2);
        ctx2d.arc(w * 0.58, h * 0.42, w * 0.045, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = poisonHex;
        ctx2d.fillRect(w * 0.41, h * 0.58, w * 0.18, h * 0.10);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TOXIN MK-IV', w * 0.5, h * 0.84, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, dayEmissive: poisonHex, dayEmissiveIntensity: 0.20, nightEmissive: poisonHex, nightEmissiveIntensity: 1.10, nightUseAccent: true });

    const matGaugeDial = makeCanvasDecal('mat_pmt_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = poisonHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.14, dayEmissive: poisonHex, dayEmissiveIntensity: 0.22, nightEmissive: poisonHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    // --- 1. Static Stone Plinth & Tapered Fortified Shaft ---
    const makeOctPoints = (r) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI * 2 / 8);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const plinthLowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.plinthW1 * 0.52), L.plinthH1, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthLow = markNamedPart(makeMesh('tower_plinth_lower', plinthLowGeo, matTrimStone));
    plinthLow.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthLow);
    plinthLowGeo.dispose();

    const plinthHighGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.plinthW2 * 0.52), L.plinthH2, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinthHigh = markNamedPart(makeMesh('tower_plinth_upper', plinthHighGeo, matStone));
    plinthHigh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthHigh);
    plinthHighGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.16 * S, 2, 2.45, L.shaftTaper));
    const towerShaft = markNamedPart(makeMesh('tower_shaft', shaftGeo, matStone));
    towerShaft.position.set(0, L.plinthTopY + L.shaftH * 0.5, 0);
    animGroup.add(towerShaft);
    shaftGeo.dispose();

    const buttressH = Math.min(L.shaftH * 0.56, 1.35 * S);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, buttressH, 0.44 * S, 0.05 * S, 2, 2.45, 0.72));
    for (const [tag, sx, sz, ry] of [
        ['fl', 1, 1, Math.PI * 0.25],
        ['fr', -1, 1, -Math.PI * 0.25],
        ['bl', 1, -1, Math.PI * 0.75],
        ['br', -1, -1, -Math.PI * 0.75]
    ]) {
        const b = makeMesh(`tower_buttress_${tag}`, buttressGeo, matTrimStone);
        b.position.set(sx * (L.shaftW * 0.46), L.plinthTopY + buttressH * 0.5 - 0.02 * S, sz * (L.shaftW * 0.46));
        b.rotation.y = ry;
        animGroup.add(b);
    }
    buttressGeo.dispose();

    for (let bi = 0; bi < 2; bi++) {
        const frac = bi === 0 ? 0.34 : 0.76;
        const bandY = L.plinthTopY + L.shaftH * frac;
        const bandW = L.shaftW * (1 - (1 - L.shaftTaper) * frac) + 0.09 * S;
        const band = makeMesh(`tower_iron_band_${bi + 1}`, makeRoundedBox(bandW, 0.11 * S, bandW, 0.03 * S, 2, 2.55), matIron);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
        const rivetGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            for (const off of [-0.38 * S, 0.38 * S]) {
                const rf = makeMesh(`tower_band_rivet_${bi + 1}_z_${sgn > 0 ? 'p' : 'n'}_${off > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                rf.position.set(off, bandY, sgn * (bandW * 0.5 + 0.008 * S));
                const rx = makeMesh(`tower_band_rivet_${bi + 1}_x_${sgn > 0 ? 'p' : 'n'}_${off > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rx.position.set(sgn * (bandW * 0.5 + 0.008 * S), bandY, off);
                animGroup.add(rf, rx);
            }
        }
        rivetGeo.dispose();
    }

    // Recessed Front Service Hatch mounted cleanly proud of tapered +Z face
    const frontHatch = markNamedPart(makeMesh('tower_front_hatch', makeRecessedPanel(0.76 * S, 0.92 * S, 0.20 * S, 0.08 * S, 0.11 * S, 0.02 * S), matIron));
    mountOnBounds(frontHatch, towerShaft, '+z', 0.015 * S, [0, -L.shaftH * 0.16, 0], animGroup);
    mountSurfaceDecal('tower_hazard_badge', frontHatch, matHazardBadge, [0.50 * S, 0.50 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Ventilation Panel & Exhaust Conduits (Back-3/4 Polish, strictly below yawPivotY)
    const rearVent = markNamedPart(makeMesh('tower_rear_vent', makeRecessedPanel(0.72 * S, 0.56 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' }), matIron));
    mountOnBounds(rearVent, towerShaft, '-z', 0.015 * S, [0, L.shaftH * 0.06, 0], animGroup);
    const ventBarGeo = makeRoundedBox(0.50 * S, 0.042 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    for (let vi = 0; vi < 3; vi++) {
        const vb = makeMesh(`tower_rear_louver_${vi + 1}`, ventBarGeo, matBrass);
        vb.position.set(0, rearVent.position.y - 0.12 * S + vi * 0.12 * S, rearVent.position.z - 0.05 * S);
        animGroup.add(vb);
    }
    ventBarGeo.dispose();
    for (const sgn of [-1, 1]) {
        const pipeZ = -(L.shaftW * 0.49 + 0.06 * S);
        makeStrutBetween(`tower_rear_exhaust_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.44 * S, L.plinthTopY + 0.10 * S, pipeZ], [sgn * 0.44 * S, L.crownBaseY - 0.06 * S, pipeZ + 0.08 * S], 0.052 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // --- 2. Upper Battlement Crown & Slewing Gear Ring ---
    const crownDeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.crownW * 0.54), L.crownH, 0.036 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const crownDeck = markNamedPart(makeMesh('tower_crown_deck', crownDeckGeo, matTrimStone));
    crownDeck.position.set(0, L.crownBaseY + L.crownH * 0.5, 0);
    animGroup.add(crownDeck);
    crownDeckGeo.dispose();

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.26 * S, 0.22 * S, 0.04 * S, 2, 2.45));
    const rMerlon = L.crownW * 0.46;
    for (let mi = 0; mi < 8; mi++) {
        const ang = mi * (Math.PI * 2 / 8);
        const m = makeMesh(`tower_merlon_${mi + 1}`, merlonGeo, matStone);
        m.position.set(Math.sin(ang) * rMerlon, L.deckTopY + 0.11 * S, Math.cos(ang) * rMerlon);
        m.rotation.y = ang;
        animGroup.add(m);
    }
    merlonGeo.dispose();

    const slewRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.88, 0.48), 0.11 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('tower_slew_ring', slewRingGeo, matGear));
    slewRing.position.set(0, L.deckTopY + 0.05 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    // --- 3. Hero Asymmetric Attachments (Strictly Inside Plinth & Below yawPivotY) ---
    if (hasVatAndPump) {
        const vatX = -(L.shaftW * 0.5 + L.rVat + 0.04 * S);
        const vatZ = -0.06 * S;
        const vatBaseY = L.plinthTopY - 0.01 * S;

        const vatPedestalGeo = makeLatheProfile([
            [0, 0], [L.rVat * 1.18, 0], [L.rVat * 1.12, 0.16 * S], [L.rVat * 1.04, 0.20 * S], [0, 0.20 * S]
        ], 14);
        const vatPedestal = markNamedPart(makeMesh('poison_vat_pedestal', vatPedestalGeo, matIron));
        vatPedestal.position.set(vatX, vatBaseY, vatZ);
        animGroup.add(vatPedestal);
        vatPedestalGeo.dispose();

        const vatLiquidY = vatBaseY + 0.19 * S;
        const vatLiquidH = L.vatH * 0.82;
        const vatLiquidGeo = makeLatheProfile([
            [0, 0], [L.rVat * 0.84, 0], [L.rVat * 0.84, vatLiquidH], [0, vatLiquidH]
        ], 16);
        const vatLiquid = markNamedPart(makeMesh('poison_vat_liquid', vatLiquidGeo, matPoison, false));
        vatLiquid.position.set(vatX, vatLiquidY, vatZ);
        animGroup.add(vatLiquid);
        vatLiquidGeo.dispose();

        const bubbleGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.12 });
        for (const [bi, bx, by, bz, sc] of [
            [1, 0.08 * S, vatLiquidH * 0.35, 0.09 * S, 0.9],
            [2, -0.09 * S, vatLiquidH * 0.65, 0.06 * S, 1.15],
            [3, 0.03 * S, vatLiquidH * 0.96, -0.04 * S, 0.85]
        ]) {
            const bub = makeMesh(`poison_vat_bubble_${bi}`, bubbleGeo, matPoison, false);
            bub.position.set(vatX + bx, vatLiquidY + by, vatZ + bz);
            bub.scale.setScalar(sc);
            animGroup.add(bub);
        }
        bubbleGeo.dispose();

        const vatGlassGeo = makeLatheProfile([
            [0, 0], [L.rVat, 0], [L.rVat, L.vatH], [0, L.vatH]
        ], 18);
        const vatGlass = markNamedPart(makeMesh('poison_vat_glass', vatGlassGeo, matGlass, false));
        vatGlass.position.set(vatX, vatLiquidY - 0.01 * S, vatZ);
        animGroup.add(vatGlass);
        vatGlassGeo.dispose();

        const vatCapGeo = makeLatheProfile([
            [0, 0], [L.rVat * 1.14, 0], [L.rVat * 1.14, 0.09 * S], [L.rVat * 0.86, 0.18 * S], [L.rVat * 0.38, 0.20 * S], [0, 0.20 * S]
        ], 14);
        const vatCap = markNamedPart(makeMesh('poison_vat_cap', vatCapGeo, matBrass));
        vatCap.position.set(vatX, vatLiquidY + L.vatH - 0.02 * S, vatZ);
        animGroup.add(vatCap);
        vatCapGeo.dispose();

        for (let ri = 0; ri < 3; ri++) {
            const ang = ri * (Math.PI * 2 / 3) + 0.4;
            const px = vatX + Math.cos(ang) * (L.rVat * 1.06);
            const pz = vatZ + Math.sin(ang) * (L.rVat * 1.06);
            makeStrutBetween(`poison_vat_rod_${ri + 1}`, [px, vatBaseY + 0.14 * S, pz], [px, vatLiquidY + L.vatH + 0.04 * S, pz], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const feedPipeGeo = makeTaperedTube([
            [vatX, vatLiquidY + L.vatH + 0.14 * S, vatZ],
            [vatX + 0.12 * S, vatLiquidY + L.vatH + 0.30 * S, vatZ],
            [-(L.shaftW * 0.44), Math.min(vatLiquidY + L.vatH + 0.24 * S, L.crownBaseY - 0.18 * S), vatZ]
        ], 0.055 * S, 10, 10);
        animGroup.add(markNamedPart(makeMesh('poison_feed_pipe', feedPipeGeo, matBrass)));
        feedPipeGeo.dispose();

        const dialBodyGeo = makeLatheProfile([[0, -0.03 * S], [0.11 * S, -0.03 * S], [0.11 * S, 0.03 * S], [0, 0.03 * S]], 14);
        dialBodyGeo.rotateX(Math.PI * 0.5);
        const vatGauge = makeMesh('poison_vat_gauge_body', dialBodyGeo, matBrass);
        vatGauge.position.set(vatX, vatLiquidY + L.vatH * 0.55, vatZ + L.rVat + 0.04 * S);
        animGroup.add(vatGauge);
        dialBodyGeo.dispose();
        mountSurfaceDecal('poison_vat_gauge_face', vatGauge, matGaugeDial, [0.18 * S, 0.18 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Opposite-side Timber Venom Shell Rack (clamped inside plinth)
        const rackX = L.shaftW * 0.5 + 0.28 * S;
        const rackZ = 0.26 * S;
        const rackBase = markNamedPart(makeMesh('ammo_rack_base', makeRoundedBox(0.46 * S, 0.16 * S, 0.64 * S, 0.025 * S, 2, 2.5), matWood));
        rackBase.position.set(rackX, L.plinthTopY + 0.07 * S, rackZ);
        rackBase.rotation.y = -0.18;
        animGroup.add(rackBase);

        const shellBodyGeo = new THREE.SphereGeometry(L.rShell, 12, 10);
        const shellBandGeo = new THREE.TorusGeometry(L.rShell * 0.98, 0.020 * S, 6, 14);
        for (const [si, dx, dy, dz] of [
            [1, -0.05 * S, L.rShell + 0.11 * S, -0.14 * S],
            [2, 0.02 * S, L.rShell + 0.11 * S, 0.14 * S],
            [3, -0.02 * S, L.rShell * 2.55 + 0.08 * S, 0.0]
        ]) {
            const shell = makeMesh(`mortar_shell_${si}`, shellBodyGeo, matIron);
            shell.position.set(rackX + dx, L.plinthTopY + dy, rackZ + dz);
            shell.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.12);
            const band = makeMesh(`mortar_shell_glow_${si}`, shellBandGeo, matPoison, false);
            band.rotation.x = Math.PI * 0.5;
            shell.add(band);
            animGroup.add(shell);
        }
        shellBodyGeo.dispose();
        shellBandGeo.dispose();
    }

    // --- 4. Rotating Mortar Turret (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turntableGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rTurntable, -0.04 * S], [L.rTurntable * 1.03, 0.05 * S], [L.rTurntable * 0.96, L.turntableH], [0, L.turntableH]
    ], 18);
    const turntable = markNamedPart(makeMesh('turret_turntable', turntableGeo, matIron));
    turretYawPivot.add(turntable);
    turntableGeo.dispose();

    const cheekPts = [
        [-0.38 * S, 0.08 * S],
        [0.42 * S, 0.08 * S],
        [0.32 * S, L.trunnionOffsetY + 0.14 * S],
        [-0.14 * S, L.trunnionOffsetY + 0.14 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.13 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.05 * S], [0.12 * S, -0.05 * S], [0.12 * S, 0.05 * S], [0, 0.05 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron));
        cheek.position.set(sgn * (L.cradleHalfW + 0.065 * S), 0, 0);
        turretYawPivot.add(cheek);
        const cap = makeMesh(`trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matBrass);
        cap.position.set(sgn * (L.cradleHalfW + 0.13 * S), L.trunnionOffsetY, 0.05 * S);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear Counterweight Bustle & Twin Alchemical Pressure Flasks (Back-3/4 + Top-Down Detail)
    const bustle = markNamedPart(makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.42 * S, 0.42 * S, 0.05 * S, 2, 2.45)), matIron));
    bustle.position.set(0, 0.34 * S, -0.54 * S);
    turretYawPivot.add(bustle);

    const rearGaugeBodyGeo = makeLatheProfile([[0, -0.03 * S], [0.12 * S, -0.03 * S], [0.12 * S, 0.03 * S], [0, 0.03 * S]], 14);
    rearGaugeBodyGeo.rotateX(Math.PI * 0.5);
    const rearGaugeBody = makeMesh('turret_rear_gauge_body', rearGaugeBodyGeo, matBrass);
    rearGaugeBody.position.set(0, 0.36 * S, -0.76 * S);
    turretYawPivot.add(rearGaugeBody);
    rearGaugeBodyGeo.dispose();
    mountSurfaceDecal('turret_rear_gauge_face', rearGaugeBody, matGaugeDial, [0.19 * S, 0.19 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const flaskGlassGeo = makeLatheProfile([[0, 0], [L.rFlask, 0], [L.rFlask, 0.38 * S], [L.rFlask * 0.55, 0.46 * S], [0, 0.46 * S]], 12);
    const flaskLiqGeo = makeLatheProfile([[0, 0.02 * S], [L.rFlask * 0.82, 0.02 * S], [L.rFlask * 0.82, 0.32 * S], [0, 0.32 * S]], 10);
    const flaskCapGeo = makeLatheProfile([[0, 0], [L.rFlask * 0.68, 0], [L.rFlask * 0.68, 0.07 * S], [0, 0.07 * S]], 10);
    for (const sgn of [-1, 1]) {
        const fx = sgn * 0.30 * S;
        const fz = -0.56 * S;
        const fy = 0.50 * S;
        const fg = makeMesh(`turret_flask_glass_${sgn > 0 ? 'l' : 'r'}`, flaskGlassGeo, matGlass, false);
        fg.position.set(fx, fy, fz);
        fg.rotation.x = -0.22;
        const fl = makeMesh(`turret_flask_liquid_${sgn > 0 ? 'l' : 'r'}`, flaskLiqGeo, matPoison, false);
        fl.position.set(fx, fy, fz);
        fl.rotation.x = -0.22;
        const fc = makeMesh(`turret_flask_cap_${sgn > 0 ? 'l' : 'r'}`, flaskCapGeo, matBrass);
        fc.position.set(fx, fy + 0.43 * S, fz - 0.10 * S);
        fc.rotation.x = -0.22;
        turretYawPivot.add(fg, fl, fc);
    }
    flaskGlassGeo.dispose();
    flaskLiqGeo.dispose();
    flaskCapGeo.dispose();

    // --- 5. Barrel Pitch Pivot, Zeroed Rest-Angle Offset & Prismatic Recoil Slide ---
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionOffsetY, 0.05 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 8] }
    }));

    const barrelRestOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_rest_offset', { rot: [-0.62, 0, 0] });

    const cradleBox = markNamedPart(makeMesh('mortar_breech_cradle', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleHalfW * 1.82, L.rBreech * 1.45, 0.62 * S, 0.04 * S, 2, 2.5)), matIron));
    cradleBox.position.set(0, -0.04 * S, 0.04 * S);
    barrelRestOffset.add(cradleBox);

    // Coupled Hydraulic Elevation Pistons bridging turret_yaw_pivot -> barrelRestOffset
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elevation_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sgn * (L.cradleHalfW * 0.72), 0.18 * S, 0.44 * S],
            barrelRestOffset, [sgn * (L.cradleHalfW * 0.72), -L.rBreech * 0.55, 0.34 * S],
            [0.048 * S, 0.030 * S],
            { cylinder: matIron, rod: matBrass },
            { embed: 0.02 * S, maxStrokeRatio: 1.45 }
        );
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelRestOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Sculpted Bulbous Mortar Barrel (Lathe +Y rotated +90° X -> +Z forward, strictly watertight)
    const barrelPts = [
        [0, -0.34 * S],
        [L.rBreech * 0.62, -0.34 * S],
        [L.rBreech * 1.06, -0.18 * S],
        [L.rBreech * 1.12, 0.10 * S],
        [L.rBreech * 0.94, 0.34 * S],
        [L.rBreech * 0.86, L.barrelLen * 0.72],
        [L.rMuzzle * 1.04, L.barrelLen * 0.86],
        [L.rMuzzle * 1.08, L.barrelLen * 0.96],
        [L.rMuzzle * 0.96, L.barrelLen],
        [L.rMuzzle * 0.72, L.barrelLen],
        [L.rMuzzle * 0.68, L.barrelLen * 0.84],
        [0, L.barrelLen * 0.84]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, 20);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mortarBarrel = markNamedPart(makeMesh('mortar_barrel_body', barrelGeo, matIron));
    recoilPivot.add(mortarBarrel);
    barrelGeo.dispose();

    // Glowing Venom Core Inside Flared Muzzle Bore
    const boreGlowGeo = makeLatheProfile([
        [0, L.barrelLen * 0.82],
        [L.rMuzzle * 0.66, L.barrelLen * 0.82],
        [L.rMuzzle * 0.64, L.barrelLen * 0.92],
        [0, L.barrelLen * 0.95]
    ], 16);
    boreGlowGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('mortar_muzzle_glow', boreGlowGeo, matPoison, false)));
    boreGlowGeo.dispose();

    // Chunky Brass Reinforcing Barrel Rings
    for (const [ri, zPos, rRing] of [
        [1, 0.16 * S, L.rBreech * 1.08],
        [2, L.barrelLen * 0.54, L.rBreech * 0.92],
        [3, L.barrelLen * 0.91, L.rMuzzle * 1.09]
    ]) {
        const ringGeo = new THREE.TorusGeometry(rRing, 0.036 * S, 8, 18);
        const ring = makeMesh(`mortar_brass_ring_${ri}`, ringGeo, matBrass);
        ring.position.set(0, 0, zPos);
        recoilPivot.add(ring);
        ringGeo.dispose();
    }

    // Side Venom Sight-Slit Capsules along Barrel Flanks
    const slitFrameGeo = makeRoundedBox(0.06 * S, 0.14 * S, L.barrelLen * 0.36, 0.015 * S, 1, 2.5);
    const slitGlowGeo = makeRoundedBox(0.035 * S, 0.08 * S, L.barrelLen * 0.30, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sf = makeMesh(`mortar_sight_frame_${sgn > 0 ? 'l' : 'r'}`, slitFrameGeo, matBrass);
        sf.position.set(sgn * (L.rBreech * 0.88), 0.02 * S, L.barrelLen * 0.44);
        const sg = makeMesh(`mortar_sight_glow_${sgn > 0 ? 'l' : 'r'}`, slitGlowGeo, matPoison, false);
        sg.position.set(sgn * (L.rBreech * 0.91), 0.02 * S, L.barrelLen * 0.44);
        recoilPivot.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // Top Aiming Spine & Rear Breech Knob
    const sightRail = makeMesh('mortar_top_sight_rail', makeRoundedBox(0.10 * S, 0.09 * S, L.barrelLen * 0.58, 0.02 * S, 1, 2.5), matBrass);
    sightRail.position.set(0, L.rBreech * 0.92, L.barrelLen * 0.36);
    const breechKnob = makeMesh('mortar_breech_knob', new THREE.SphereGeometry(0.11 * S, 10, 8), matBrass);
    breechKnob.position.set(0, 0, -0.38 * S);
    recoilPivot.add(sightRail, breechKnob);

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.shaftW * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, 0.58 * S, -0.54 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthLow, plinthHigh, towerShaft, crownDeck], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turntable, bustle], { name: 'col_turret_housing', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(mortarBarrel, { name: 'col_mortar_barrel', type: 'capsule', parentNode: recoilPivot, axis: 'z', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}