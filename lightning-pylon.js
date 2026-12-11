// Asset: lightning_pylon | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi armored Tesla defense pylon with stepped stone plinth, tapered pedestal,
// stacked copper capacitor coils, asymmetric transformer bank, and counter-rotating plasma emitter crown.

export const meta = {
    id: 'lightning_pylon',
    name: 'Lightning Pylon',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'night_emissive'],
    sceneTags: ['tower', 'pylon', 'lightning', 'tesla', 'defense', 'turret', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_brass', options: ['storm_brass', 'obsidian_arc', 'vanguard_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSideCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Storm Brass Pylon', values: { colorway: 'storm_brass', accentColor: '', coilRings: 3, hasSideCapacitors: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Coil', values: { colorway: 'vanguard_cobalt', accentColor: '', coilRings: 2, hasSideCapacitors: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged 4-Ring Spire', values: { colorway: 'obsidian_arc', accentColor: '#00E5FF', coilRings: 4, hasSideCapacitors: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Arc Surge', values: { colorway: 'storm_brass', accentColor: '#00E5FF', coilRings: 3, hasSideCapacitors: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Cobalt Spire', values: { colorway: 'vanguard_cobalt', accentColor: '#FF9E2C', coilRings: 4, hasSideCapacitors: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['arc_relay_node', 'tesla_barricade_wall', 'storm_capacitor_crate', 'heavy_mortar_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_brass', 'obsidian_arc', 'vanguard_cobalt'], 'storm_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 2, 4, 3);
    const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasSideCapacitors, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        storm_brass: { stone: '#6E7682', armor: '#465466', frame: '#2E343E', brass: '#D4A24C', ceramic: '#E8EEF5', glow: '#00E5FF' },
        obsidian_arc: { stone: '#4B505A', armor: '#2C313C', frame: '#1F232B', brass: '#C48A42', ceramic: '#DCE6F2', glow: '#FF3B6B' },
        vanguard_cobalt: { stone: '#76808C', armor: '#2F6FD6', frame: '#2A3342', brass: '#E0B556', ceramic: '#F2F6FA', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spireH = (1.15 + coilRings * 0.34) * S;
    const plinthH = 0.24 * S;
    const tierH = 0.20 * S;
    const pedBaseY = plinthH + tierH - 0.03 * S;
    const pedH = 1.42 * S;
    const collarY = pedBaseY + pedH - 0.02 * S;
    const spireBaseY = collarY + 0.16 * S;
    const crownY = spireBaseY + spireH;
    const orbOffsetY = 0.44 * S;
    const finialTipY = orbOffsetY + 0.68 * S;

    const L = strictLayout({
        S, coilRings, hasSideCapacitors,
        plinthW: 2.52 * S, plinthH, plinthD: 2.52 * S,
        tierW: 2.04 * S, tierH, tierD: 2.04 * S,
        pedBaseY, pedW: 1.38 * S, pedH, pedD: 1.38 * S, pedTaper: 0.84,
        collarY, spireBaseY, spireH, rSpireBot: 0.28 * S, rSpireTop: 0.19 * S,
        crownY, orbOffsetY, rOrb: 0.24 * S, rGlass: 0.32 * S, finialTipY
    });

    const matStone = makeMat('mat_pylon_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03 });
    const matArmor = makeMat('mat_pylon_armor', 'primary_surface', { color: pal.armor, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.46, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_pylon_frame', 'secondary_trim', { color: pal.frame, roughness: 0.56, metalness: 0.40, hdrMetalness: 0.72 });
    const matBrass = makeMat('mat_pylon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRotorBrass = makeMat('mat_pylon_rotor_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matCeramic = makeMat('mat_pylon_ceramic', 'stone_mineral', { color: pal.ceramic, roughness: 0.16, metalness: 0.08 });
    const matGlass = makeMat('mat_pylon_glass', 'glass_clear', {
        color: '#9EE8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, renderOrder: 2
    });
    const matCore = makeMat('mat_pylon_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.5, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pylon_stone) matByName.mat_pylon_stone.color.set(p.stone);
        if (matByName.mat_pylon_armor) matByName.mat_pylon_armor.color.set(p.armor);
        if (matByName.mat_pylon_frame) matByName.mat_pylon_frame.color.set(p.frame);
        if (matByName.mat_pylon_brass) matByName.mat_pylon_brass.color.set(p.brass);
        if (matByName.mat_pylon_rotor_brass) matByName.mat_pylon_rotor_brass.color.set(p.brass);
        if (matByName.mat_pylon_ceramic) matByName.mat_pylon_ceramic.color.set(p.ceramic);
        if (matByName.mat_pylon_core) {
            matByName.mat_pylon_core.color.set(g);
            setDayEmissive(matByName.mat_pylon_core, g, 0.42);
            setNightEmissive(matByName.mat_pylon_core, g, 1.65);
        }
    });

    const basePlinth = markNamedPart(makeMesh('pylon_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.38), matStone));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperPlinth = markNamedPart(makeMesh('pylon_plinth_tier', makeRoundedBox(L.tierW, L.tierH, L.tierD, 0.06 * S, 2, 2.45), matFrame));
    upperPlinth.position.set(0, L.plinthH + L.tierH * 0.5 - 0.015 * S, 0);
    animGroup.add(upperPlinth);

    const boltGeo = makeRoundedBox(0.11 * S, 0.06 * S, 0.11 * S, 0.018 * S, 1, 2.6);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.64 * S, 0.44 * S, 0.03 * S, 2, 2.5, 0.72));
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const buttress = makeMesh(`pylon_buttress_${i + 1}`, buttressGeo, matArmor);
        buttress.position.set(sn * 0.76 * S, L.pedBaseY + 0.30 * S, cs * 0.76 * S);
        buttress.rotation.y = ang;
        animGroup.add(buttress);

        const bolt = makeMesh(`pylon_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(sn * 1.18 * S, L.plinthH + 0.025 * S, cs * 1.18 * S);
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    const pedestal = markNamedPart(makeMesh('pylon_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.08 * S, 2, 2.45, L.pedTaper)), matArmor));
    pedestal.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const hatchH = 0.70 * S;
    const hatchBotY = L.pedBaseY + 0.32 * S;
    const zWallAtHatchBot = L.pedD * 0.5 * (1 - (1 - L.pedTaper) * ((hatchBotY - L.pedBaseY) / L.pedH));
    const hatchD = 0.24 * S;
    const hatchRecess = 0.08 * S;
    const hatchCenterZ = zWallAtHatchBot + 0.02 * S + hatchRecess - hatchD * 0.5 + 0.02 * S;
    const frontHatch = markNamedPart(makeMesh('pylon_front_hatch', makeRecessedPanel(0.66 * S, hatchH, hatchD, 0.07 * S, hatchRecess, 0.015 * S), matFrame));
    frontHatch.position.set(0, hatchBotY + hatchH * 0.5, hatchCenterZ);
    animGroup.add(frontHatch);

    const matHazardDecal = makeCanvasDecal('mat_pylon_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A938';
        for (let s = -h; s < w + h; s += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(s, h - 54); ctx2d.lineTo(s + 22, h - 54);
            ctx2d.lineTo(s + 46, h); ctx2d.lineTo(s + 24, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 104);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.54, 62); ctx2d.lineTo(w * 0.34, h * 0.44);
        ctx2d.lineTo(w * 0.50, h * 0.44); ctx2d.lineTo(w * 0.42, h * 0.72);
        ctx2d.lineTo(w * 0.68, h * 0.36); ctx2d.lineTo(w * 0.52, h * 0.36);
        ctx2d.closePath(); ctx2d.fill();
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-ARC 900KV', w * 0.5, h - 14, w - 48);
    }, { width: 512, height: 512, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('pylon_hazard_decal', frontHatch, matHazardDecal, [0.46 * S, 0.50 * S], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.76 * S, 0.055 * S, 0.14 * S, 0.012 * S, 1, 2.55);
    for (let f = 0; f < 4; f++) {
        const fy = L.pedBaseY + 0.34 * S + f * 0.22 * S;
        const zBack = -L.pedD * 0.5 * (1 - (1 - L.pedTaper) * ((fy - L.pedBaseY) / L.pedH));
        const fin = makeMesh(`pylon_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, fy, zBack - 0.04 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        const rearCableGeo = makeTaperedTube([
            [sx * 0.28 * S, L.pedBaseY + 1.12 * S, -0.58 * S],
            [sx * 0.34 * S, L.pedBaseY + 0.88 * S, -0.82 * S],
            [sx * 0.36 * S, L.pedBaseY + 0.36 * S, -0.86 * S],
            [sx * 0.34 * S, L.plinthH + 0.12 * S, -0.80 * S]
        ], 0.042 * S, 12, 8);
        animGroup.add(makeMesh(`pylon_rear_cable_${sx > 0 ? 'l' : 'r'}`, rearCableGeo, matBrass));
    }

    const collarGeo = makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.68 * S, 0.06 * S], [0.56 * S, 0.16 * S],
        [0.44 * S, 0.20 * S], [0, 0.20 * S]
    ], 16);
    const slewCollar = markNamedPart(makeMesh('pylon_slew_collar', collarGeo, matFrame));
    slewCollar.position.set(0, L.collarY, 0);
    animGroup.add(slewCollar);

    const spirePts = [[0, -0.04 * S], [L.rSpireBot, -0.04 * S]];
    const ribSegs = L.coilRings * 2 + 2;
    for (let k = 0; k <= ribSegs; k++) {
        const u = k / ribSegs;
        const y = u * (L.spireH + 0.04 * S);
        const rBase = L.rSpireBot + (L.rSpireTop - L.rSpireBot) * u;
        const bulge = k % 2 === 1 ? 0.045 * S : 0;
        spirePts.push([rBase + bulge, y]);
    }
    spirePts.push([0, L.spireH + 0.04 * S]);
    const spireCore = markNamedPart(makeMesh('pylon_spire_core', makeLatheProfile(spirePts, 16), matCeramic));
    spireCore.position.set(0, L.spireBaseY, 0);
    animGroup.add(spireCore);

    for (let r = 0; r < L.coilRings; r++) {
        const u = (r + 0.55) / (L.coilRings + 0.1);
        const ringY = L.spireBaseY + u * L.spireH;
        const rRing = (0.64 - u * 0.18) * S;
        const rTube = (0.068 - u * 0.010) * S;
        const ringGeo = new THREE.TorusGeometry(rRing, rTube, 10, 24);
        ringGeo.rotateX(Math.PI * 0.5);
        const ringMesh = markNamedPart(makeMesh(`pylon_coil_ring_${r + 1}`, ringGeo, matBrass));
        ringMesh.position.set(0, ringY, 0);
        animGroup.add(ringMesh);

        const rSpireAtY = L.rSpireBot + (L.rSpireTop - L.rSpireBot) * u;
        for (let b = 0; b < 4; b++) {
            const ang = b * Math.PI * 0.5;
            const sn = Math.sin(ang), cs = Math.cos(ang);
            makeStrutBetween(
                `pylon_coil_brace_${r + 1}_${b + 1}`,
                [sn * (rSpireAtY - 0.02 * S), ringY, cs * (rSpireAtY - 0.02 * S)],
                [sn * (rRing - rTube * 0.3), ringY, cs * (rRing - rTube * 0.3)],
                0.028 * S, matFrame, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    if (L.hasSideCapacitors) {
        const txX = 0.88 * S;
        const txZ = 0.04 * S;
        const txBaseY = L.plinthH + L.tierH - 0.02 * S;
        const txDrumGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.26 * S, 0.06 * S], [0.24 * S, 0.72 * S],
            [0.20 * S, 0.78 * S], [0.11 * S, 0.80 * S], [0.11 * S, 0.94 * S], [0, 0.96 * S]
        ], 14);
        const txDrum = markNamedPart(makeMesh('pylon_side_transformer', txDrumGeo, matArmor));
        txDrum.position.set(txX, txBaseY, txZ);
        animGroup.add(txDrum);

        const txFinGeo = new THREE.TorusGeometry(0.25 * S, 0.024 * S, 8, 16);
        txFinGeo.rotateX(Math.PI * 0.5);
        for (let f = 0; f < 3; f++) {
            const tf = makeMesh(`pylon_tx_fin_${f + 1}`, txFinGeo, matFrame);
            tf.position.set(txX, txBaseY + (0.18 + f * 0.20) * S, txZ);
            animGroup.add(tf);
        }
        txFinGeo.dispose();

        const txBushing = makeMesh('pylon_tx_bushing', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.07 * S, 0.14 * S], [0, 0.16 * S]], 12), matCeramic);
        txBushing.position.set(txX, txBaseY + 0.92 * S, txZ);
        const txBeacon = makeMesh('pylon_side_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matCore, false);
        txBeacon.position.set(txX, txBaseY + 1.10 * S, txZ);
        animGroup.add(txBushing, txBeacon);

        const conduitGeo = makeTaperedTube([
            [txX - 0.14 * S, txBaseY + 0.66 * S, txZ],
            [txX - 0.22 * S, txBaseY + 0.96 * S, txZ],
            [0.54 * S, txBaseY + 1.06 * S, txZ]
        ], 0.036 * S, 10, 8);
        animGroup.add(makeMesh('pylon_side_conduit', conduitGeo, matBrass));

        const gBoxX = -0.84 * S;
        const gBox = markNamedPart(makeMesh('pylon_ground_box', makeRoundedBox(0.38 * S, 0.52 * S, 0.42 * S, 0.03 * S, 2, 2.5), matFrame));
        gBox.position.set(gBoxX, txBaseY + 0.26 * S, 0.06 * S);
        animGroup.add(gBox);

        const matDial = makeCanvasDecal('mat_pylon_voltage_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141A24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
        mountSurfaceDecal('pylon_voltage_dial', gBox, matDial, [0.22 * S, 0.22 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const dialBezel = makeMesh('pylon_dial_bezel', new THREE.TorusGeometry(0.115 * S, 0.016 * S, 8, 16), matBrass);
        dialBezel.position.set(gBoxX, txBaseY + 0.26 * S, 0.275 * S);
        animGroup.add(dialBezel);

        makeStrutBetween('pylon_ground_busbar', [gBoxX + 0.16 * S, txBaseY + 0.34 * S, 0.06 * S], [-0.56 * S, txBaseY + 0.34 * S, 0.06 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    }

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.crownY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crownHubGeo = makeLatheProfile([
        [0, -0.04 * S], [0.34 * S, -0.04 * S], [0.40 * S, 0.06 * S],
        [0.32 * S, 0.18 * S], [0.22 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    turretYaw.add(markNamedPart(makeMesh('pylon_crown_hub', crownHubGeo, matRotorBrass)));

    const tipSphereGeo = new THREE.SphereGeometry(0.068 * S, 10, 8);
    const prongTips = [];
    for (let p = 0; p < 3; p++) {
        const ang = p * ((Math.PI * 2) / 3);
        const sn = Math.sin(ang), cs = Math.cos(ang);
        const tipPt = [sn * 0.44 * S, L.orbOffsetY + 0.26 * S, cs * 0.44 * S];
        prongTips.push(tipPt);
        const prongGeo = makeTaperedTube([
            [sn * 0.28 * S, 0.08 * S, cs * 0.28 * S],
            [sn * 0.56 * S, 0.26 * S, cs * 0.56 * S],
            [sn * 0.54 * S, L.orbOffsetY + 0.08 * S, cs * 0.54 * S],
            tipPt
        ], [0.052 * S, 0.046 * S, 0.038 * S, 0.028 * S], 12, 8);
        turretYaw.add(makeMesh(`pylon_emitter_prong_${p + 1}`, prongGeo, matRotorBrass));

        const tipBall = makeMesh(`pylon_prong_tip_${p + 1}`, tipSphereGeo, matBrass);
        tipBall.position.set(tipPt[0], tipPt[1], tipPt[2]);
        turretYaw.add(tipBall);
    }
    tipSphereGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYaw, [0, L.orbOffsetY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = new THREE.TorusGeometry(0.46 * S, 0.036 * S, 10, 24);
    outerRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('pylon_gyro_ring', outerRingGeo, matRotorBrass)));

    const nubGeo = makeRoundedBox(0.075 * S, 0.075 * S, 0.075 * S, 0.015 * S, 1, 2.6);
    for (let n = 0; n < 4; n++) {
        const ang = n * Math.PI * 0.5;
        const nub = makeMesh(`pylon_gyro_nub_${n + 1}`, nubGeo, matFrame);
        nub.position.set(Math.sin(ang) * 0.46 * S, 0, Math.cos(ang) * 0.46 * S);
        ringOuterPivot.add(nub);
    }
    nubGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.orbOffsetY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.04 * S, 0.04 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 1.2 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1)));
    corePivot.add(markNamedPart(makeMesh('pylon_plasma_core', coreGeo, matCore, false)));

    const glassDome = markNamedPart(makeMesh('pylon_containment_glass', new THREE.SphereGeometry(L.rGlass, 16, 12), matGlass, false));
    turretYaw.add(glassDome);
    glassDome.position.set(0, L.orbOffsetY, 0);

    for (let a = 0; a < 3; a++) {
        const tp = prongTips[a];
        const boltGeoArc = makeLightningBoltGeo(
            [0, L.orbOffsetY, 0],
            [tp[0], tp[1], tp[2]],
            { segments: 6, jaggedness: 0.055 * S, radius: 0.016 * S, branches: 0, seed: 41 + a * 17 }
        );
        const arcMesh = makeMesh(`pylon_energy_arc_${a + 1}`, boltGeoArc, matCore, false);
        arcMesh.userData.allowFloat = true;
        turretYaw.add(arcMesh);
    }

    const finialGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.05 * S], [0.06 * S, 0.12 * S],
        [0.032 * S, 0.36 * S], [0.018 * S, 0.40 * S], [0, 0.40 * S]
    ], 12);
    const finialRod = markNamedPart(makeMesh('pylon_finial_rod', finialGeo, matRotorBrass));
    finialRod.position.set(0, L.orbOffsetY + L.rGlass - 0.03 * S, 0);
    turretYaw.add(finialRod);

    const finialTip = makeMesh('pylon_finial_orb', new THREE.SphereGeometry(0.055 * S, 10, 8), matCore, false);
    finialTip.position.set(0, L.finialTipY, 0);
    turretYaw.add(finialTip);

    addSocket('turret_muzzle', turretYaw, [0, L.finialTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [0, L.finialTipY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([basePlinth, upperPlinth, pedestal], { name: 'col_pylon_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spireCore, turretYaw], { name: 'col_pylon_spire', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}