// Asset: octagonal_landing_pad | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'octagonal_landing_pad',
    name: 'Octagonal Spaceport Landing Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'landing_zone', 'night_beacon'],
    sceneTags: ['space', 'sci-fi', 'landing_pad', 'launchpad', 'starport', 'octagon', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'frontier_amber', 'obsidian_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasGantryTower: { type: 'boolean', group: 'structure', default: true },
        hasPerimeterFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Starport Pad', values: { colorway: 'orbital_white', accentColor: '', towerHeightRatio: 1.0, hasGantryTower: true, hasPerimeterFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Open Pad', values: { colorway: 'frontier_amber', accentColor: '', towerHeightRatio: 0.85, hasGantryTower: false, hasPerimeterFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Fleet Launchpad', values: { colorway: 'orbital_white', accentColor: '', towerHeightRatio: 1.15, hasGantryTower: true, hasPerimeterFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Approach Beacon', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', towerHeightRatio: 1.05, hasGantryTower: true, hasPerimeterFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frontier Gantry Pad', values: { colorway: 'frontier_amber', accentColor: '#FF9E2C', towerHeightRatio: 1.0, hasGantryTower: true, hasPerimeterFloodlights: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['orbital_shuttle_craft', 'spaceport_fuel_tanker', 'starport_cargo_crane', 'modular_airlock_corridor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'frontier_amber', 'obsidian_cyan'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.15, 1.0);
    const hasGantryTower = options.hasGantryTower !== undefined ? Boolean(options.hasGantryTower) : true;
    const hasPerimeterFloodlights = options.hasPerimeterFloodlights !== undefined ? Boolean(options.hasPerimeterFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasGantryTower, hasPerimeterFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            concrete: '#5E6570',
            deck: '#D6DCE3',
            trim: '#3B4350',
            hazard: '#E59A2B',
            metal: '#B8C4D0',
            glass: '#7CC8F2',
            glow: '#00E5FF'
        },
        frontier_amber: {
            concrete: '#61584F',
            deck: '#C7B69B',
            trim: '#433A33',
            hazard: '#D97B24',
            metal: '#A69D91',
            glass: '#9AC6D8',
            glow: '#FF9E2C'
        },
        obsidian_cyan: {
            concrete: '#2C323D',
            deck: '#424B5A',
            trim: '#20252E',
            hazard: '#D4A24C',
            metal: '#8A98A8',
            glass: '#59B4E6',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const OCT_APOTHEM = Math.cos(Math.PI / 8);
    const rFoundation = 8.8 * S;
    const rSkirt = 7.75 * S;
    const rDeck = 7.25 * S;
    const hFoundation = 1.45 * S;
    const hSkirt = 1.10 * S;
    const hDeck = 0.68 * S;
    const deckTopY = hFoundation + hSkirt + hDeck - 0.04 * S;
    const towerBaseY = hFoundation - 0.04 * S;
    const towerH = 19.6 * S * towerHeightRatio;
    const mastH = 4.1 * S * towerHeightRatio;

    const L = strictLayout({
        S,
        rFoundation,
        rSkirt,
        rDeck,
        aFoundation: rFoundation * OCT_APOTHEM,
        aSkirt: rSkirt * OCT_APOTHEM,
        aDeck: rDeck * OCT_APOTHEM,
        hFoundation,
        hSkirt,
        hDeck,
        deckTopY,
        rCenterRing: 2.35 * S,
        rampW: 3.8 * S,
        rampStartZ: rDeck * OCT_APOTHEM - 0.16 * S,
        rampEndZ: rFoundation * OCT_APOTHEM + 3.35 * S,
        towerX: -6.15 * S,
        towerZ: -6.15 * S,
        towerW: 3.15 * S,
        towerBaseY,
        towerH,
        mastH,
        spireTopY: towerBaseY + towerH + mastH,
        hasGantryTower: hasGantryTower ? 1 : 0,
        hasPerimeterFloodlights: hasPerimeterFloodlights ? 1 : 0
    });

    const makeOctPoints = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matDeck = makeMat('mat_pad_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.72, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.24
    });
    const matHazard = makeMat('mat_pad_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.10
    });
    const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_pad_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_deck) matByName.mat_pad_deck.color.set(p.deck);
        if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
        if (matByName.mat_pad_hazard) matByName.mat_pad_hazard.color.set(p.hazard);
        if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
        if (matByName.mat_pad_glass) matByName.mat_pad_glass.color.set(p.glass);
        if (matByName.mat_pad_beacon) {
            matByName.mat_pad_beacon.color.set(g);
            setDayEmissive(matByName.mat_pad_beacon, g, 0.35);
            setNightEmissive(matByName.mat_pad_beacon, g, 1.75);
        }
    });

    const foundationGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rFoundation), L.hFoundation, 0.12 * S, {
        axis: 'y', cornerRadius: 0.24 * S, bevelSegments: 2
    }));
    const foundation = markNamedPart(makeMesh('pad_foundation_base', foundationGeo, matConcrete));
    foundation.position.set(0, L.hFoundation * 0.5, 0);
    animGroup.add(foundation);
    foundationGeo.dispose();

    const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rSkirt), L.hSkirt, 0.10 * S, {
        axis: 'y', cornerRadius: 0.20 * S, bevelSegments: 2
    }));
    const skirt = markNamedPart(makeMesh('pad_blast_skirt', skirtGeo, matTrim));
    skirt.position.set(0, L.hFoundation + L.hSkirt * 0.5 - 0.02 * S, 0);
    animGroup.add(skirt);
    skirtGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rDeck), L.hDeck, 0.08 * S, {
        axis: 'y', cornerRadius: 0.18 * S, bevelSegments: 2
    }));
    const deck = markNamedPart(makeMesh('pad_main_deck', deckGeo, matDeck));
    deck.position.set(0, L.hFoundation + L.hSkirt + L.hDeck * 0.5 - 0.04 * S, 0);
    animGroup.add(deck);
    deckGeo.dispose();

    const centerRingGeo = makeBeveledExtrude(makeOctPoints(L.rCenterRing), 0.14 * S, 0.03 * S, {
        axis: 'y', cornerRadius: 0.12 * S, bevelSegments: 2
    });
    const centerRing = markNamedPart(makeMesh('pad_center_trim_ring', centerRingGeo, matTrim));
    centerRing.position.set(0, L.deckTopY + 0.04 * S, 0);
    animGroup.add(centerRing);
    centerRingGeo.dispose();

    const grateGeo = makeBeveledExtrude(makeOctPoints(L.rCenterRing * 0.78), 0.16 * S, 0.02 * S, {
        axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 1
    });
    const blastGrate = markNamedPart(makeMesh('pad_blast_grate_core', grateGeo, matMetal));
    blastGrate.position.set(0, L.deckTopY + 0.055 * S, 0);
    animGroup.add(blastGrate);
    grateGeo.dispose();

    const matPadDecal = makeCanvasDecal('mat_pad_marking', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#20252E';
        ctx2d.lineWidth = 10;
        ctx2d.setLineDash([24, 18]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.hazard;
        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);
            ctx2d.fillRect(-10, -w * 0.40, 20, 34);
            ctx2d.restore();
        }

        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.fillRect(cx - 74, cy - 86, 30, 172);
        ctx2d.fillRect(cx + 44, cy - 86, 30, 172);
        ctx2d.fillRect(cx - 56, cy - 16, 112, 32);

        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PAD-08', cx, h * 0.86, w * 0.46);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('pad_helipad_marking', deck, matPadDecal, [L.aDeck * 1.62, L.aDeck * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.022 * S, parent: animGroup
    });

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, L.hSkirt + 0.52 * S, 1.35 * S, 0.08 * S, 2, 2.4, 0.72));
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.55 * S, 0.44 * S, 0.62 * S, 0.08 * S, 2, 2.45));
    const lightHousingGeo = makeRoundedBox(0.56 * S, 0.24 * S, 0.34 * S, 0.04 * S, 1, 2.4);
    const lightLensGeo = makeRoundedBox(0.42 * S, 0.12 * S, 0.18 * S, 0.03 * S, 1, 2.4);

    for (let i = 0; i < 8; i++) {
        const faceAng = i * (Math.PI / 4);
        const vertAng = (i + 0.5) * (Math.PI / 4);

        const bx = Math.sin(vertAng) * (L.rSkirt + 0.26 * S);
        const bz = Math.cos(vertAng) * (L.rSkirt + 0.26 * S);
        const but = makeMesh(`pad_buttress_${i + 1}`, buttressGeo, matMetal);
        but.position.set(bx, L.hFoundation + (L.hSkirt + 0.32 * S) * 0.5 - 0.12 * S, bz);
        but.rotation.y = vertAng;
        animGroup.add(but);

        const ex = Math.sin(vertAng) * (L.rDeck - 0.38 * S);
        const ez = Math.cos(vertAng) * (L.rDeck - 0.38 * S);
        const bump = makeMesh(`pad_edge_bumper_${i + 1}`, bumperGeo, i % 2 === 0 ? matHazard : matTrim);
        bump.position.set(ex, L.deckTopY + 0.16 * S, ez);
        bump.rotation.y = vertAng;
        animGroup.add(bump);

        const lx = Math.sin(faceAng) * (L.aDeck - 0.46 * S);
        const lz = Math.cos(faceAng) * (L.aDeck - 0.46 * S);
        if (i !== 0) {
            const lh = makeMesh(`pad_edge_light_base_${i + 1}`, lightHousingGeo, matTrim);
            lh.position.set(lx, L.deckTopY + 0.09 * S, lz);
            lh.rotation.y = faceAng;
            animGroup.add(lh);

            const lens = makeMesh(`pad_edge_light_${i + 1}`, lightLensGeo, matGlow, false);
            lens.position.set(lx, L.deckTopY + 0.20 * S, lz);
            lens.rotation.y = faceAng;
            animGroup.add(lens);
        }
    }
    buttressGeo.dispose();
    bumperGeo.dispose();
    lightHousingGeo.dispose();
    lightLensGeo.dispose();

    const rampDz = L.rampEndZ - L.rampStartZ;
    const rampDy = L.deckTopY - 0.18 * S;
    const rampHyp = Math.hypot(rampDz, rampDy);
    const rampPitch = Math.atan2(rampDy, rampDz);
    const rampMidZ = (L.rampStartZ + L.rampEndZ) * 0.5;
    const rampMidY = (L.deckTopY + 0.14 * S) * 0.5 - 0.12 * S;

    const rampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, 0.38 * S, rampHyp + 0.28 * S, 0.06 * S, 2, 2.45));
    const entryRamp = markNamedPart(makeMesh('pad_entry_ramp', rampGeo, matConcrete));
    entryRamp.position.set(0, rampMidY, rampMidZ);
    entryRamp.rotation.x = rampPitch;
    animGroup.add(entryRamp);
    rampGeo.dispose();

    const curbGeo = makeRoundedBox(0.32 * S, 0.56 * S, rampHyp + 0.20 * S, 0.05 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const curb = makeMesh(`pad_ramp_curb_${tag}`, curbGeo, matHazard);
        curb.position.set(sx * (L.rampW * 0.5 + 0.08 * S), rampMidY + 0.18 * S, rampMidZ);
        curb.rotation.x = rampPitch;
        animGroup.add(curb);

        const railX = sx * (L.rampW * 0.5 + 0.08 * S);
        makeStrutBetween(
            `pad_ramp_rail_${tag}`,
            [railX, L.deckTopY + 0.92 * S, L.rampStartZ + 0.15 * S],
            [railX, 0.96 * S, L.rampEndZ - 0.15 * S],
            0.055 * S, matMetal, { embed: 0.04 * S, parent: animGroup }
        );
        makeStrutBetween(
            `pad_ramp_post_top_${tag}`,
            [railX, L.deckTopY + 0.92 * S, L.rampStartZ + 0.15 * S],
            [railX, L.deckTopY - 0.04 * S, L.rampStartZ + 0.15 * S],
            0.055 * S, matMetal, { embed: 0.04 * S, parent: animGroup }
        );
        makeStrutBetween(
            `pad_ramp_post_bot_${tag}`,
            [railX, 0.96 * S, L.rampEndZ - 0.15 * S],
            [railX, 0.14 * S, L.rampEndZ - 0.15 * S],
            0.055 * S, matMetal, { embed: 0.04 * S, parent: animGroup }
        );
    }
    curbGeo.dispose();

    const entryVestibule = markNamedPart(makeMesh(
        'pad_entry_vestibule',
        makeRecessedPanel(2.35 * S, 1.55 * S, 0.72 * S, 0.24 * S, 0.40 * S, 0.05 * S),
        matTrim
    ));
    entryVestibule.position.set(3.25 * S, L.hFoundation + 0.72 * S, L.aSkirt + 0.16 * S);
    animGroup.add(entryVestibule);

    const matSign = makeCanvasDecal('mat_pad_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SECTOR 08', w * 0.5, h * 0.48, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('LANDING CONTROL', w * 0.5, h * 0.78, w - 72);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pad_entry_sign', entryVestibule, matSign, [1.85 * S, 0.68 * S], {
        face: '+z', offsetUV: [0, 0.56 * S], surfaceOffset: 0.018 * S, parent: animGroup
    });

    const rearManifold = markNamedPart(makeMesh(
        'pad_rear_manifold',
        makeRecessedPanel(3.2 * S, 1.45 * S, 0.78 * S, 0.26 * S, 0.42 * S, 0.05 * S),
        matTrim
    ));
    rearManifold.position.set(0, L.hFoundation + 0.68 * S, -(L.aSkirt + 0.18 * S));
    rearManifold.rotation.y = Math.PI;
    animGroup.add(rearManifold);

    const rTank = 0.58 * S;
    const tankGeo = makeLatheProfile([
        [0, 0],
        [rTank * 0.85, 0.06 * S],
        [rTank, 0.24 * S],
        [rTank, 1.95 * S],
        [rTank * 0.88, 2.22 * S],
        [rTank * 0.42, 2.38 * S],
        [0, 2.42 * S]
    ], 14);
    const cradleGeo = makeRoundedBox(1.38 * S, 0.42 * S, 1.38 * S, 0.06 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tx = sx * 2.35 * S;
        const tz = -(L.aSkirt + 0.56 * S);

        const cradle = makeMesh(`pad_fuel_cradle_${tag}`, cradleGeo, matConcrete);
        cradle.position.set(tx, L.hFoundation + 0.16 * S, tz);
        animGroup.add(cradle);

        const tank = markNamedPart(makeMesh(`pad_fuel_tank_${tag}`, tankGeo, matMetal));
        tank.position.set(tx, L.hFoundation + 0.34 * S, tz);
        animGroup.add(tank);

        makeStrutBetween(
            `pad_fuel_pipe_${tag}`,
            [tx, L.hFoundation + 1.85 * S, tz],
            [sx * 1.25 * S, L.hFoundation + 1.05 * S, -(L.aSkirt - 0.15 * S)],
            0.12 * S, matHazard, { embed: 0.08 * S, parent: animGroup }
        );
    }
    tankGeo.dispose();
    cradleGeo.dispose();

    const louverGeo = makeRoundedBox(0.92 * S, 0.26 * S, 0.48 * S, 0.04 * S, 1, 2.4);
    for (let li = 0; li < 3; li++) {
        const louv = makeMesh(`pad_exhaust_louver_${li + 1}`, louverGeo, matMetal);
        louv.position.set((li - 1) * 1.12 * S, L.hFoundation + 0.52 * S, -(L.aSkirt + 0.42 * S));
        animGroup.add(louv);
    }
    louverGeo.dispose();

    const bollardGeo = makeRoundedBox(0.34 * S, 0.68 * S, 0.34 * S, 0.05 * S, 1, 2.4);
    for (const [bi, bx, bz] of [
        [1, 3.65 * S, 5.15 * S],
        [2, -3.65 * S, 5.15 * S],
        [3, 5.15 * S, -3.65 * S],
        [4, -5.15 * S, 3.65 * S]
    ]) {
        const bol = makeMesh(`pad_deck_bollard_${bi}`, bollardGeo, matHazard);
        bol.position.set(bx, L.deckTopY + 0.30 * S, bz);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    let gantryGroup = null;
    if (hasGantryTower) {
        gantryGroup = makeGroup('pad_gantry_group');
        animGroup.add(gantryGroup);

        const gBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.towerW * 0.78), L.hFoundation + 0.85 * S, 0.08 * S, {
            axis: 'y', cornerRadius: 0.14 * S, bevelSegments: 2
        }));
        const gBase = markNamedPart(makeMesh('gantry_base_plinth', gBaseGeo, matConcrete));
        gBase.position.set(L.towerX, (L.hFoundation + 0.85 * S) * 0.5, L.towerZ);
        gantryGroup.add(gBase);
        gBaseGeo.dispose();

        const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerW, 0.14 * S, 2, 2.5, 0.72));
        const gShaft = markNamedPart(makeMesh('gantry_tower_shaft', shaftGeo, matDeck));
        gShaft.position.set(L.towerX, L.towerBaseY + L.towerH * 0.5, L.towerZ);
        gShaft.rotation.y = Math.PI * 0.25;
        gantryGroup.add(gShaft);
        shaftGeo.dispose();

        const collarGeo = makeRoundedBox(1, 0.42 * S, 1, 0.06 * S, 1, 2.45);
        for (let ci = 1; ci <= 3; ci++) {
            const t = ci * 0.24;
            const cw = L.towerW * (1 - 0.28 * t) + 0.46 * S;
            const col = makeMesh(`gantry_collar_${ci}`, collarGeo, matTrim);
            col.scale.set(cw, 1, cw);
            col.position.set(L.towerX, L.towerBaseY + L.towerH * t, L.towerZ);
            col.rotation.y = Math.PI * 0.25;
            gantryGroup.add(col);
        }
        collarGeo.dispose();

        const obsY = L.towerBaseY + L.towerH * 0.84;
        const obsPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 1.18, 2.35 * S, L.towerW * 1.18, 0.12 * S, 2, 2.5));
        const obsPod = markNamedPart(makeMesh('gantry_control_cab', obsPodGeo, matTrim));
        obsPod.position.set(L.towerX, obsY, L.towerZ);
        obsPod.rotation.y = Math.PI * 0.25;
        gantryGroup.add(obsPod);
        obsPodGeo.dispose();

        const obsWinGeo = makeRoundedBox(L.towerW * 1.24, 1.05 * S, L.towerW * 1.24, 0.08 * S, 1, 2.4);
        const obsWin = makeMesh('gantry_control_glass', obsWinGeo, matGlass, false);
        obsWin.position.set(L.towerX, obsY + 0.15 * S, L.towerZ);
        obsWin.rotation.y = Math.PI * 0.25;
        gantryGroup.add(obsWin);
        obsWinGeo.dispose();

        const obsGlowGeo = makeRoundedBox(L.towerW * 1.06, 0.34 * S, L.towerW * 1.06, 0.05 * S, 1, 2.4);
        const obsGlow = makeMesh('gantry_control_glow', obsGlowGeo, matGlow, false);
        obsGlow.position.set(L.towerX, obsY + 0.15 * S, L.towerZ);
        obsGlow.rotation.y = Math.PI * 0.25;
        gantryGroup.add(obsGlow);
        obsGlowGeo.dispose();

        const capY = L.towerBaseY + L.towerH;
        const mastGeo = makeLatheProfile([
            [0, 0],
            [0.42 * S, 0.08 * S],
            [0.28 * S, L.mastH * 0.45],
            [0.14 * S, L.mastH * 0.92],
            [0, L.mastH]
        ], 10);
        const mast = markNamedPart(makeMesh('gantry_comms_mast', mastGeo, matMetal));
        mast.position.set(L.towerX, capY - 0.06 * S, L.towerZ);
        gantryGroup.add(mast);
        mastGeo.dispose();

        const rDish = 0.95 * S;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [rDish * 0.35, 0.06 * S],
            [rDish * 0.78, 0.22 * S],
            [rDish, 0.46 * S],
            [rDish * 0.92, 0.50 * S],
            [rDish * 0.65, 0.26 * S],
            [0, 0.12 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('gantry_radar_dish', dishGeo, matDeck));
        dish.position.set(L.towerX + 0.85 * S, capY + 0.95 * S, L.towerZ + 0.85 * S);
        dish.rotation.set(Math.PI * 0.32, Math.PI * 0.25, 0);
        gantryGroup.add(dish);
        dishGeo.dispose();

        makeStrutBetween(
            'gantry_dish_mount',
            [L.towerX, capY + 0.72 * S, L.towerZ],
            [L.towerX + 0.82 * S, capY + 0.92 * S, L.towerZ + 0.82 * S],
            0.12 * S, matTrim, { embed: 0.08 * S, parent: gantryGroup }
        );

        const rBeacon = 0.30 * S;
        const beaconGeo = new THREE.SphereGeometry(rBeacon, 10, 8);
        const topBeacon = markNamedPart(makeMesh('gantry_aviation_beacon', beaconGeo, matGlow, false));
        topBeacon.position.set(L.towerX, L.spireTopY + 0.06 * S, L.towerZ);
        gantryGroup.add(topBeacon);
        beaconGeo.dispose();

        const boomRootY = L.towerBaseY + L.towerH * 0.56;
        const boomTipX = L.towerX + 4.35 * S;
        const boomTipZ = L.towerZ + 4.35 * S;
        makeStrutBetween(
            'gantry_umbilical_boom',
            [L.towerX, boomRootY, L.towerZ],
            [boomTipX, boomRootY + 0.25 * S, boomTipZ],
            0.26 * S, matHazard, { embed: 0.15 * S, parent: gantryGroup }
        );
        makeStrutBetween(
            'gantry_boom_brace',
            [L.towerX, boomRootY - 2.65 * S, L.towerZ],
            [L.towerX + 3.10 * S, boomRootY + 0.15 * S, L.towerZ + 3.10 * S],
            0.16 * S, matMetal, { embed: 0.12 * S, parent: gantryGroup }
        );
        const boomHeadGeo = makeRoundedBox(0.88 * S, 0.96 * S, 0.88 * S, 0.08 * S, 1, 2.4);
        const boomHead = makeMesh('gantry_boom_coupler', boomHeadGeo, matTrim);
        boomHead.position.set(boomTipX, boomRootY + 0.25 * S, boomTipZ);
        boomHead.rotation.y = Math.PI * 0.25;
        gantryGroup.add(boomHead);
        boomHeadGeo.dispose();

        makeStrutBetween(
            'gantry_deck_bridge_l',
            [L.towerX + 1.15 * S, L.deckTopY + 0.45 * S, L.towerZ + 1.75 * S],
            [L.towerX + 2.45 * S, L.deckTopY - 0.15 * S, L.towerZ + 2.45 * S],
            0.22 * S, matMetal, { embed: 0.10 * S, parent: gantryGroup }
        );
    }

    if (hasPerimeterFloodlights) {
        const stanchionPositions = [
            [6.05 * S, 6.05 * S, -Math.PI * 0.75],
            [-6.05 * S, 6.05 * S, Math.PI * 0.75],
            [6.05 * S, -6.05 * S, -Math.PI * 0.25],
            ...(hasGantryTower ? [] : [[-6.05 * S, -6.05 * S, Math.PI * 0.25]])
        ];
        const postBaseGeo = makeRoundedBox(0.84 * S, 0.56 * S, 0.84 * S, 0.07 * S, 1, 2.4);
        const lampHeadGeo = makeRoundedBox(0.95 * S, 0.52 * S, 0.48 * S, 0.06 * S, 1, 2.4);
        const lampFaceGeo = makeRoundedBox(0.76 * S, 0.34 * S, 0.12 * S, 0.03 * S, 1, 2.4);

        for (let fi = 0; fi < stanchionPositions.length; fi++) {
            const [fx, fz, yaw] = stanchionPositions[fi];
            const fBaseY = L.hFoundation - 0.04 * S;
            const fTopY = L.deckTopY + 3.45 * S;

            const pBase = makeMesh(`pad_flood_base_${fi + 1}`, postBaseGeo, matTrim);
            pBase.position.set(fx, fBaseY + 0.24 * S, fz);
            pBase.rotation.y = yaw;
            animGroup.add(pBase);

            makeStrutBetween(
                `pad_flood_mast_${fi + 1}`,
                [fx, fBaseY + 0.30 * S, fz],
                [fx * 0.94, fTopY, fz * 0.94],
                [0.18 * S, 0.13 * S], matMetal, { embed: 0.08 * S, parent: animGroup }
            );

            const head = makeMesh(`pad_flood_head_${fi + 1}`, lampHeadGeo, matTrim);
            head.position.set(fx * 0.93, fTopY + 0.12 * S, fz * 0.93);
            head.rotation.set(0.32, yaw, 0);
            animGroup.add(head);

            const face = makeMesh(`pad_flood_lens_${fi + 1}`, lampFaceGeo, matGlow, false);
            face.position.set(fx * 0.91, fTopY + 0.06 * S, fz * 0.91);
            face.rotation.set(0.32, yaw, 0);
            animGroup.add(face);
        }
        postBaseGeo.dispose();
        lampHeadGeo.dispose();
        lampFaceGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.08 * S, L.rampEndZ + 0.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket(
        'roof_mount',
        animGroup,
        hasGantryTower ? [L.towerX, L.spireTopY + 0.45 * S, L.towerZ] : [0, L.deckTopY + 0.55 * S, 0],
        [0, 0, 0],
        { accepts: ['vfx_status'] }
    );
    addSocket('top_stack', animGroup, [0, L.deckTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });
    addSocket('pipe_port', animGroup, [0, L.hFoundation + 0.75 * S, -(L.aSkirt + 0.62 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([foundation, skirt, deck], { name: 'col_pad_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_entry_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, rampMidY, rampMidZ],
        rot: [rampPitch, 0, 0],
        halfExtents: [L.rampW * 0.5 + 0.2 * S, 0.24 * S, (rampHyp + 0.28 * S) * 0.5],
        layer: 'architecture'
    });
    if (gantryGroup) {
        addAutoCollider(gantryGroup, { name: 'col_gantry_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}