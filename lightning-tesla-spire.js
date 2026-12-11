// Asset: lightning_tesla_spire | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal fortified plinth + asymmetric side transformer -> 360-deg slew-ring turret -> tapered ribbed ceramic spire + helical windings + spinning flywheel + glowing plasma crown & crackling arcs.

export const meta = {
    id: 'lightning_tesla_spire',
    name: 'Lightning Tesla Spire',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_rotary', 'energy_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower_defense', 'tesla', 'lightning', 'spire', 'turret', 'coil', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_brass', options: ['cobalt_brass', 'copper_volt', 'obsidian_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        hasArcPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Brass Spire',
            values: { colorway: 'cobalt_brass', accentColor: '', coilTiers: 3, spireHeight: 1.0, hasArcPylons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Pylon',
            values: { colorway: 'cobalt_brass', accentColor: '', coilTiers: 2, spireHeight: 0.85, hasArcPylons: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Storm Obelisk',
            values: { colorway: 'copper_volt', accentColor: '', coilTiers: 4, spireHeight: 1.25, hasArcPylons: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Night Spire',
            values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', coilTiers: 3, spireHeight: 1.05, hasArcPylons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Quad-Coil Bare Tower',
            values: { colorway: 'copper_volt', accentColor: '#FF9E2C', coilTiers: 4, spireHeight: 0.95, hasArcPylons: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arc_capacitor_node', 'plasma_mortar_bastion', 'clockwork_ballista_tower', 'volt_barrier_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        mountPivotAtLocal, mountOnBounds,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_brass', 'copper_volt', 'obsidian_crimson'], 'cobalt_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTiers = clampInt(options.coilTiers, 2, 4, 3);
    const spireHeight = clamp(options.spireHeight, 0.85, 1.25, 1.0);
    const hasArcPylons = options.hasArcPylons !== undefined ? Boolean(options.hasArcPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTiers, spireHeight, hasArcPylons, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cobalt_brass: {
            stone: '#6D7682',
            armor: '#2D527C',
            iron: '#363D47',
            brass: '#D4A24C',
            copper: '#C76D45',
            ceramic: '#DCE8F2',
            glow: '#00E5FF'
        },
        copper_volt: {
            stone: '#77726B',
            armor: '#3D6B5E',
            iron: '#3B3A3E',
            brass: '#DFAF56',
            copper: '#D47341',
            ceramic: '#EAE3D2',
            glow: '#40F0FF'
        },
        obsidian_crimson: {
            stone: '#565A64',
            armor: '#7D2835',
            iron: '#2B3038',
            brass: '#C99846',
            copper: '#B85D3B',
            ceramic: '#CFD6DF',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const colH = 2.45 * spireHeight * S;
    const plinthH = 0.28 * S;
    const plinthStepH = 0.16 * S;
    const pedH = 1.18 * S;
    const yawPivotY = plinthH + plinthStepH + pedH - 0.04 * S;

    const L = strictLayout({
        S,
        coilTiers,
        spireHeight,
        hasArcPylons,
        rPlinth: 1.58 * S,
        plinthH,
        rPlinthStep: 1.32 * S,
        plinthStepH,
        pedW: 1.56 * S,
        pedD: 1.56 * S,
        pedH,
        yawPivotY,
        rSlew: 0.72 * S,
        slewH: 0.18 * S,
        colH,
        rColBase: 0.44 * S,
        rColTop: 0.22 * S,
        rotorLocalY: 0.18 * S + colH * 0.44,
        crownLocalY: 0.18 * S + colH + 0.34 * S,
        rCrownTorus: 0.48 * S,
        rCrownTube: 0.14 * S,
        rCore: 0.25 * S,
        rodTipLocalY: 0.68 * S
    });

    const matStone = makeMat('mat_spire_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matArmor = makeMat('mat_spire_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_spire_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78
    });
    const matBrass = makeMat('mat_spire_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotaryBrass = makeMat('mat_spire_rotary_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotarySteel = makeMat('mat_spire_rotary_steel', 'metal_hardware', {
        color: '#B2C0CE', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_spire_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCeramic = makeMat('mat_spire_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.28, metalness: 0.06, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_spire_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmissiveCore = makeMat('mat_spire_emissive_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matEmissiveHalo = makeMat('mat_spire_emissive_halo', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.02,
        transparent: true, opacity: nightMode ? 0.34 : 0.18, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerMaterialEffect(matEmissiveCore, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_stone) matByName.mat_spire_stone.color.set(p.stone);
        if (matByName.mat_spire_armor) matByName.mat_spire_armor.color.set(p.armor);
        if (matByName.mat_spire_iron) matByName.mat_spire_iron.color.set(p.iron);
        if (matByName.mat_spire_brass) matByName.mat_spire_brass.color.set(p.brass);
        if (matByName.mat_spire_rotary_brass) matByName.mat_spire_rotary_brass.color.set(p.brass);
        if (matByName.mat_spire_copper) matByName.mat_spire_copper.color.set(p.copper);
        if (matByName.mat_spire_ceramic) matByName.mat_spire_ceramic.color.set(p.ceramic);
        if (matByName.mat_spire_emissive_core) {
            matByName.mat_spire_emissive_core.color.set(g);
            setDayEmissive(matByName.mat_spire_emissive_core, g, 0.48);
            setNightEmissive(matByName.mat_spire_emissive_core, g, 1.85);
        }
        if (matByName.mat_spire_emissive_halo) {
            matByName.mat_spire_emissive_halo.color.set(g);
            setDayEmissive(matByName.mat_spire_emissive_halo, g, 0.38);
            setNightEmissive(matByName.mat_spire_emissive_halo, g, 1.35);
            matByName.mat_spire_emissive_halo.opacity = applied.nightMode ? 0.34 : 0.18;
        }
    });

    // ---- 1. Octagonal Stepped Stone Plinth & Fortified Pedestal (Static Base) ----
    const octPts = (r) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinth), L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('spire_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinthStep), L.plinthStepH, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const stepMesh = markNamedPart(makeMesh('spire_plinth_step', stepGeo, matIron));
    stepMesh.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.015 * S, 0);
    animGroup.add(stepMesh);

    const pedBaseY = L.plinthH + L.plinthStepH - 0.03 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.09 * S, 2, 2.4, 0.86));
    const pedMesh = markNamedPart(makeMesh('spire_pedestal', pedGeo, matArmor));
    pedMesh.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedMesh);

    const collarGeo = makeRoundedBox(L.pedW * 0.90, 0.14 * S, L.pedD * 0.90, 0.04 * S, 2, 2.5);
    const pedCapMesh = makeMesh('spire_pedestal_cap', collarGeo, matIron);
    pedCapMesh.position.set(0, pedBaseY + L.pedH - 0.02 * S, 0);
    animGroup.add(pedCapMesh);

    // 4 Corner Buttress Ribs with Chunky Brass Rivets
    const ribPts = [
        [0, 0],
        [0.40 * S, 0],
        [0.34 * S, 0.24 * S],
        [0.18 * S, L.pedH * 0.86],
        [0, L.pedH * 0.94]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.20 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S }));
    const rivetGeo = new THREE.SphereGeometry(0.036 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const rib = makeMesh(`spire_buttress_${i + 1}`, ribGeo, matIron);
        rib.position.set(Math.cos(ang) * (L.pedW * 0.44), pedBaseY - 0.02 * S, Math.sin(ang) * (L.pedD * 0.44));
        rib.rotation.y = -ang;
        animGroup.add(rib);

        const rv = makeMesh(`spire_buttress_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(ang) * (L.pedW * 0.44 + 0.28 * S), pedBaseY + 0.22 * S, Math.sin(ang) * (L.pedD * 0.44 + 0.28 * S));
        animGroup.add(rv);
    }
    ribGeo.dispose();
    rivetGeo.dispose();

    // Front Control Hatch (proud of tapered wall via mountOnBounds) + 512px Voltage Stencil
    const hatchMesh = markNamedPart(makeMesh('spire_control_hatch', makeRecessedPanel(0.68 * S, 0.62 * S, 0.16 * S, 0.07 * S, 0.08 * S, 0.018 * S), matIron));
    mountOnBounds(hatchMesh, pedMesh, '+z', 0.02 * S, [0, -0.02 * S, 0], animGroup);

    const hatchDecalMat = makeCanvasDecal('mat_spire_hatch_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1E2530', primaryColor: '#E6B84C', accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FFD15C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.54, h * 0.18);
        ctx2d.lineTo(w * 0.34, h * 0.52);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.44, h * 0.82);
        ctx2d.lineTo(w * 0.68, h * 0.46);
        ctx2d.lineTo(w * 0.52, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillStyle = '#E8F4FA';
        ctx2d.fillText('HV-9000', w * 0.5, h * 0.91, w * 0.78);
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('spire_hatch_emblem', hatchMesh, hatchDecalMat, [0.48 * S, 0.44 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Circular Brass Voltage Gauge on Front-Left Pedestal Cheek (+X, +Z)
    const rDial = 0.15 * S;
    const dialHousingGeo = makeLatheProfile([
        [0, 0], [rDial, 0], [rDial, 0.06 * S], [rDial * 0.86, 0.085 * S], [0, 0.085 * S]
    ], lodSeg(16, 12));
    const dialMesh = markNamedPart(makeMesh('spire_volt_gauge', dialHousingGeo, matBrass));
    dialMesh.rotation.x = Math.PI * 0.5;
    dialMesh.position.set(0.50 * S, pedBaseY + L.pedH * 0.62, L.pedD * 0.44);
    animGroup.add(dialMesh);

    const dialDecalMat = makeCanvasDecal('mat_spire_dial_face', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#F7F1E3';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2A313C';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = t >= 6 ? '#D93B3B' : '#2A313C';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.56, cy - r * 0.42);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2A313C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', cx, cy + r * 0.55, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });
    mountSurfaceDecal('spire_volt_dial_decal', dialMesh, dialDecalMat, [rDial * 1.56, rDial * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Cooling Vent & Twin Power Intake Manifolds (Back-3/4 Polish)
    const rearVent = markNamedPart(makeMesh('spire_rear_vent', makeRecessedPanel(0.76 * S, 0.56 * S, 0.14 * S, 0.07 * S, 0.07 * S, 0.016 * S, { upAxis: '-z' }), matIron));
    mountOnBounds(rearVent, pedMesh, '-z', 0.02 * S, [0, 0.04 * S, 0], animGroup);

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.10 * S, 0.04 * S], [0.10 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(12, 8));
    for (const [idx, sx] of [[-1, -0.34 * S], [1, 0.34 * S]]) {
        const pf = makeMesh(`spire_power_port_${idx < 0 ? 'a' : 'b'}`, portFlangeGeo, matBrass);
        pf.rotation.x = -Math.PI * 0.5;
        pf.position.set(sx, pedBaseY + 0.24 * S, -(L.pedD * 0.47));
        animGroup.add(pf);
    }
    portFlangeGeo.dispose();

    // Hero Asymmetry: Low-Profile Side Capacitor Bank (-X Flank, clamped inside plinth & strictly below yawPivotY)
    const txX = -0.96 * S;
    const txH = 0.72 * S;
    const txBox = markNamedPart(makeMesh('spire_capacitor_bank', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, txH, 0.68 * S, 0.05 * S, 2, 2.4)), matIron));
    txBox.position.set(txX, L.plinthH + txH * 0.5 - 0.02 * S, 0.06 * S);
    animGroup.add(txBox);

    const finGeo = makeLatheProfile([
        [0, 0], [0.07 * S, 0], [0.095 * S, 0.04 * S], [0.06 * S, 0.08 * S],
        [0.095 * S, 0.12 * S], [0.06 * S, 0.16 * S], [0.08 * S, 0.21 * S], [0, 0.22 * S]
    ], lodSeg(12, 8));
    for (let fi = 0; fi < 3; fi++) {
        const fz = -0.16 * S + fi * 0.22 * S;
        const fin = makeMesh(`spire_cap_insulator_${fi + 1}`, finGeo, matCeramic);
        fin.position.set(txX, L.plinthH + txH - 0.03 * S, fz);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Heavy Copper Conduit Bridging Side Capacitor Bank into Pedestal
    const conduitGeo = makeTaperedTube([
        [txX + 0.16 * S, L.plinthH + txH * 0.72, 0.06 * S],
        [txX + 0.30 * S, L.plinthH + txH * 0.88, 0.06 * S],
        [-L.pedW * 0.42, pedBaseY + L.pedH * 0.62, 0.06 * S]
    ], 0.055 * S, lodSeg(14, 10), lodSeg(10, 8));
    animGroup.add(makeMesh('spire_cap_conduit', conduitGeo, matCopper));

    // Secondary Asymmetric Junction Box (+X Flank, smaller & lower for silhouette rhythm)
    const jBox = makeMesh('spire_junction_box', makeRoundedBox(0.30 * S, 0.42 * S, 0.44 * S, 0.04 * S, 2, 2.5), matBrass);
    jBox.position.set(0.88 * S, L.plinthH + 0.20 * S, -0.18 * S);
    animGroup.add(jBox);

    // ---- 2. Rotary Turret Yaw Assembly (turret_yaw_pivot -> Spire Column + Coils + Pylons) ----
    const turretYaw = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    // Toothed Brass Slew-Ring Gear centered at [0, 0, 0]
    const slewPts = makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.48);
    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slewPts, L.slewH, 0.02 * S, { axis: 'y', cornerRadius: 0.01 * S }));
    const slewMesh = markNamedPart(makeMesh('spire_slew_gear', slewGeo, matRotaryBrass));
    slewMesh.position.set(0, L.slewH * 0.5, 0);
    turretYaw.add(slewMesh);

    const turretDeckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 0.86, 0], [L.rSlew * 0.86, 0.14 * S], [L.rColBase * 1.18, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(20, 14));
    const turretDeck = markNamedPart(makeMesh('spire_turret_deck', turretDeckGeo, matIron));
    turretDeck.position.set(0, L.slewH - 0.02 * S, 0);
    turretYaw.add(turretDeck);

    // Tapered Ribbed Ceramic Central Spire Column (closed watertight lathe)
    const colStartY = L.slewH + 0.18 * S;
    const colPairs = [[0, 0], [L.rColBase, 0]];
    const ribSegs = 10;
    for (let i = 0; i <= ribSegs; i++) {
        const t = i / ribSegs;
        const y = t * L.colH;
        const rBaseAt = L.rColBase + (L.rColTop - L.rColBase) * t;
        const bulge = (i % 2 === 1 && i < ribSegs) ? 0.055 * S : 0;
        colPairs.push([rBaseAt + bulge, y]);
    }
    colPairs.push([L.rColTop * 1.25, L.colH + 0.12 * S], [0, L.colH + 0.12 * S]);
    const colGeo = makeLatheProfile(colPairs, lodSeg(20, 14));
    const colMesh = markNamedPart(makeMesh('spire_ceramic_column', colGeo, matCeramic));
    colMesh.position.set(0, colStartY, 0);
    turretYaw.add(colMesh);

    // Helical Copper Induction Winding Hugging the Tapered Column
    const evalColRadiusAtY = (y) => {
        const t = clamp((y - colStartY) / L.colH, 0, 1, 0);
        return L.rColBase + (L.rColTop - L.rColBase) * t + 0.025 * S;
    };
    const helixGeo = wrapRibbonOnSurface(evalColRadiusAtY, colStartY + 0.16 * S, colStartY + L.colH - 0.14 * S, {
        turns: 3.5, samples: lodSeg(48, 32), thickness: 0.042 * S, width: 0.068 * S, embed: 0.012 * S, profile: 'strap'
    });
    turretYaw.add(markNamedPart(makeMesh('spire_helical_winding', helixGeo, matCopper)));

    // Stacked Copper Induction Coil Rings (`coilTiers`: 2..4) with 4 Brass Support Brackets Each
    for (let ti = 0; ti < L.coilTiers; ti++) {
        const frac = (ti + 0.6) / (L.coilTiers + 0.25);
        const tierY = colStartY + L.colH * (0.14 + frac * 0.72);
        const colRAt = evalColRadiusAtY(tierY);
        const rRing = (0.76 - frac * 0.24) * S;
        const ringTubeR = (0.062 - frac * 0.008) * S;

        const ringPts = [];
        const ringSteps = lodSeg(24, 16);
        for (let k = 0; k < ringSteps; k++) {
            const a = (k / ringSteps) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, tierY, Math.sin(a) * rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, ringTubeR, ringSteps, lodSeg(10, 8), { closed: true });
        turretYaw.add(markNamedPart(makeMesh(`spire_coil_ring_${ti + 1}`, ringGeo, matCopper)));

        for (let bi = 0; bi < 4; bi++) {
            const ba = bi * (Math.PI * 0.5) + ti * 0.39;
            makeStrutBetween(
                `spire_coil_strut_${ti + 1}_${bi + 1}`,
                [Math.cos(ba) * (colRAt - 0.03 * S), tierY, Math.sin(ba) * (colRAt - 0.03 * S)],
                [Math.cos(ba) * rRing, tierY, Math.sin(ba) * rRing],
                0.028 * S,
                matRotaryBrass,
                { parent: turretYaw, embed: 0.02 * S, radialSeg: 8 }
            );
        }
    }

    // ---- 3. Continuous Spinning Induction Rotor (rotor_pivot centered at [0,0,0]) ----
    const rotorPivot = mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.rotorLocalY, 0], {
        role: 'rotor_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    });

    const rHub = evalColRadiusAtY(L.rotorLocalY) + 0.09 * S;
    const hubGeo = makeLatheProfile([
        [0, -0.07 * S], [rHub, -0.07 * S], [rHub + 0.05 * S, 0], [rHub, 0.07 * S], [0, 0.07 * S]
    ], lodSeg(18, 12));
    rotorPivot.add(markNamedPart(makeMesh('spire_rotor_hub', hubGeo, matRotarySteel)));

    const orbGeo = new THREE.SphereGeometry(0.085 * S, 12, 10);
    for (let ri = 0; ri < 3; ri++) {
        const ra = ri * ((Math.PI * 2) / 3);
        const rArmEnd = rHub + 0.42 * S;
        makeStrutBetween(
            `spire_rotor_arm_${ri + 1}`,
            [Math.cos(ra) * (rHub - 0.02 * S), 0, Math.sin(ra) * (rHub - 0.02 * S)],
            [Math.cos(ra) * rArmEnd, 0.05 * S, Math.sin(ra) * rArmEnd],
            [0.036 * S, 0.026 * S],
            matRotaryBrass,
            { parent: rotorPivot, embed: 0.02 * S, radialSeg: 8 }
        );
        const orb = makeMesh(`spire_rotor_orb_${ri + 1}`, orbGeo, matEmissiveCore, false);
        orb.position.set(Math.cos(ra) * rArmEnd, 0.05 * S, Math.sin(ra) * rArmEnd);
        rotorPivot.add(orb);
    }
    orbGeo.dispose();

    // ---- 4. Optional 3 Curved Arc-Discharger Pylons + Crackling Lightning Bolts ----
    if (L.hasArcPylons) {
        const emitterTipGeo = new THREE.SphereGeometry(0.075 * S, 12, 10);
        for (let pi = 0; pi < 3; pi++) {
            const pa = pi * ((Math.PI * 2) / 3) + Math.PI / 6;
            const c = Math.cos(pa), s = Math.sin(pa);
            const p0 = [c * (L.rSlew * 0.72), L.slewH + 0.14 * S, s * (L.rSlew * 0.72)];
            const p1 = [c * (L.rSlew * 1.16), colStartY + L.colH * 0.36, s * (L.rSlew * 1.16)];
            const p2 = [c * (L.rSlew * 1.06), colStartY + L.colH * 0.76, s * (L.rSlew * 1.06)];
            const p3 = [c * (L.rCrownTorus * 1.38), L.crownLocalY - 0.16 * S, s * (L.rCrownTorus * 1.38)];

            const pylonGeo = makeTaperedTube([p0, p1, p2, p3], [0.072 * S, 0.058 * S, 0.048 * S, 0.036 * S], lodSeg(18, 12), lodSeg(10, 8));
            turretYaw.add(markNamedPart(makeMesh(`spire_arc_pylon_${pi + 1}`, pylonGeo, matArmor)));

            const tipMesh = makeMesh(`spire_pylon_tip_${pi + 1}`, emitterTipGeo, matRotaryBrass);
            tipMesh.position.set(p3[0], p3[1], p3[2]);
            turretYaw.add(tipMesh);

            const boltTarget = [c * (L.rCrownTorus * 0.85), L.crownLocalY, s * (L.rCrownTorus * 0.85)];
            const boltGeo = makeLightningBoltGeo(p3, boltTarget, {
                segments: 7, jaggedness: 0.075 * S, radius: 0.022 * S, branches: 1, seed: 31 + pi * 17
            });
            turretYaw.add(makeMesh(`spire_lightning_arc_${pi + 1}`, boltGeo, matEmissiveCore, false));
        }
        emitterTipGeo.dispose();
    }

    // ---- 5. Energy Core Apex Crown (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', turretYaw, [0, L.crownLocalY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.9 }
    });

    // Fluted Brass Crown Torus Shroud
    const torusPts = [];
    const tSteps = lodSeg(28, 18);
    for (let k = 0; k < tSteps; k++) {
        const a = (k / tSteps) * Math.PI * 2;
        torusPts.push([Math.cos(a) * L.rCrownTorus, 0, Math.sin(a) * L.rCrownTorus]);
    }
    const crownTorusGeo = makeTaperedTube(torusPts, L.rCrownTube, tSteps, lodSeg(12, 8), { closed: true });
    corePivot.add(markNamedPart(makeMesh('spire_crown_torus', crownTorusGeo, matRotaryBrass)));

    // Lower Neck Pedestal Bridging Column Top to Crown Torus
    const neckGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rColTop * 1.15, -0.34 * S], [L.rColTop * 0.85, -0.14 * S], [L.rCrownTorus * 0.72, -0.02 * S], [0, -0.02 * S]
    ], lodSeg(16, 12));
    corePivot.add(makeMesh('spire_crown_neck', neckGeo, matRotarySteel));

    // Faceted Glowing Plasma Core Orb + Volumetric Halo Shell Pair
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
    const corePair = makeVolumetricShellPair('spire_plasma_core', coreGeo, matEmissiveCore, matEmissiveHalo, { coreScale: 1.24 });
    corePivot.add(corePair.group);

    // Protective Glass Containment Dome Clamped to Crown
    const domeGeo = new THREE.SphereGeometry(L.rCore * 1.38, lodSeg(18, 12), lodSeg(12, 8));
    corePivot.add(makeMesh('spire_core_glass', domeGeo, matGlass, false));

    // Top Brass Lightning Rod Finial
    const rodGeo = makeLatheProfile([
        [0, 0.14 * S], [0.11 * S, 0.14 * S], [0.065 * S, 0.30 * S],
        [0.09 * S, 0.42 * S], [0.032 * S, 0.56 * S], [0, L.rodTipLocalY]
    ], lodSeg(14, 10));
    corePivot.add(markNamedPart(makeMesh('spire_lightning_rod', rodGeo, matRotaryBrass)));

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', corePivot, [0, L.rodTipLocalY, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', corePivot, [0, L.rodTipLocalY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.pedD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('port_a', animGroup, [-0.34 * S, pedBaseY + 0.24 * S, -(L.pedD * 0.47 + 0.16 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.34 * S, pedBaseY + 0.24 * S, -(L.pedD * 0.47 + 0.16 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, stepMesh, pedMesh, txBox], { name: 'col_spire_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([slewMesh, colMesh], { name: 'col_spire_column', type: 'capsule', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(corePivot, { name: 'col_spire_crown', type: 'sphere', parentNode: corePivot, layer: 'mechanism' });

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