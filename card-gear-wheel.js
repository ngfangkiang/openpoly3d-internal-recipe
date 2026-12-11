// Asset: card_gear_wheel | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center
// Clockwork card-suit gear wheel with counter-rotating escapement ring and dual-face dial

export const meta = {
    id: 'card_gear_wheel',
    name: 'Card Gear Wheel',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['gear', 'wheel', 'card', 'clockwork', 'steampunk', 'machinery', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'obsidian_casino', 'aether_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 20, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 8, step: 2 },
        hasEscapementRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Brass Card Gear',
            values: { colorway: 'royal_brass', accentColor: '', teethCount: 14, spokeCount: 4, hasEscapementRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 10-Tooth Pinion',
            values: { colorway: 'obsidian_casino', accentColor: '', teethCount: 10, spokeCount: 4, hasEscapementRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 20-Tooth Master Wheel',
            values: { colorway: 'royal_brass', accentColor: '#FF9E2C', teethCount: 20, spokeCount: 8, hasEscapementRing: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Aether Night Clockwork',
            values: { colorway: 'obsidian_casino', accentColor: '#00E5FF', teethCount: 16, spokeCount: 6, hasEscapementRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Silver 6-Spoke Gear',
            values: { colorway: 'aether_silver', accentColor: '#FF3B6B', teethCount: 12, spokeCount: 6, hasEscapementRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['clockwork_card_shuffler', 'brass_escapement_pendulum', 'steampunk_axle_coupler', 'aether_pressure_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'obsidian_casino', 'aether_silver'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 20, 14);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 4);
    const hasEscapementRing = options.hasEscapementRing !== undefined ? Boolean(options.hasEscapementRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasEscapementRing, nightMode, scale: S });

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
        royal_brass: {
            brass: '#D4A24C',
            steel: '#5A6472',
            hub: '#343B46',
            enamel: '#C93B4B',
            rubber: '#262A30',
            glow: '#FF9E2C'
        },
        obsidian_casino: {
            brass: '#C9963E',
            steel: '#3A414A',
            hub: '#232830',
            enamel: '#B8293D',
            rubber: '#1B1F24',
            glow: '#00E5FF'
        },
        aether_silver: {
            brass: '#C2CEDB',
            steel: '#4E5B6B',
            hub: '#2D3542',
            enamel: '#2F6FD6',
            rubber: '#242930',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuterBase = (0.64 + (teethCount - 14) * 0.014) * S;
    const L = strictLayout({
        S,
        teethCount,
        spokeCount,
        hasEscapementRing,
        rOuter: rOuterBase,
        rInner: rOuterBase * 0.80,
        rRimMid: rOuterBase * 0.72,
        rDamper: rOuterBase * 0.62,
        rSpokeMid: rOuterBase * 0.45,
        rEscapement: rOuterBase * 0.50,
        rHub: 0.21 * S,
        rHubCap: 0.155 * S,
        gearDepth: 0.20 * S,
        webDepth: 0.088 * S,
        spokeDepth: 0.128 * S,
        hubHalfD: 0.145 * S,
        axleHalfD: 0.205 * S
    });

    const matBrass = makeMat('mat_card_gear_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_card_gear_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines', aoAxis: 'radial_z'
    });
    const matHub = makeMat('mat_card_gear_hub', 'primary_surface', {
        color: pal.hub, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.76, microKind: 'panel_lines', aoAxis: 'radial_z'
    });
    const matEnamel = makeMat('mat_card_gear_enamel', 'cloth_accent', {
        color: pal.enamel, roughness: 0.40, metalness: 0.08, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_card_gear_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_card_gear_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_gear_brass) matByName.mat_card_gear_brass.color.set(p.brass);
        if (matByName.mat_card_gear_steel) matByName.mat_card_gear_steel.color.set(p.steel);
        if (matByName.mat_card_gear_hub) matByName.mat_card_gear_hub.color.set(p.hub);
        if (matByName.mat_card_gear_enamel) matByName.mat_card_gear_enamel.color.set(p.enamel);
        if (matByName.mat_card_gear_rubber) matByName.mat_card_gear_rubber.color.set(p.rubber);
        if (matByName.mat_card_gear_glow) {
            matByName.mat_card_gear_glow.color.set(g);
            setDayEmissive(matByName.mat_card_gear_glow, g, 0.28);
            setNightEmissive(matByName.mat_card_gear_glow, g, 1.55);
        }
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, 0, 0], {
        role: 'gear_wheel',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(
            makeCogPoints(L.teethCount, L.rOuter, L.rInner, 0.46),
            L.gearDepth,
            0.016 * S,
            { axis: 'z', bevelSegments: 2 }
        )
    );
    gearPivot.add(markNamedPart(makeMesh('card_gear_outer_cog', cogGeo, matBrass)));
    cogGeo.dispose();

    const webGeo = makeLatheProfile([
        [0, -L.webDepth * 0.5],
        [L.rInner + 0.012 * S, -L.webDepth * 0.5],
        [L.rInner + 0.012 * S, L.webDepth * 0.5],
        [0, L.webDepth * 0.5]
    ], 24);
    webGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('card_gear_inner_web', webGeo, matHub)));
    webGeo.dispose();

    const rimFlangeGeo = new THREE.TorusGeometry(L.rRimMid, 0.032 * S, 10, 28);
    const damperRingGeo = new THREE.TorusGeometry(L.rDamper, 0.020 * S, 8, 24);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'f' : 'b';
        const rim = makeMesh(`card_gear_rim_flange_${side}`, rimFlangeGeo, matSteel);
        rim.position.set(0, 0, sgn * 0.088 * S);
        gearPivot.add(rim);

        const damper = makeMesh(`card_gear_rubber_damper_${side}`, damperRingGeo, matRubber);
        damper.position.set(0, 0, sgn * 0.056 * S);
        gearPivot.add(damper);
    }
    rimFlangeGeo.dispose();
    damperRingGeo.dispose();

    const spokeLen = (L.rRimMid - L.rHub) + 0.05 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeLen, 0.082 * S, L.spokeDepth, 0.016 * S, 2, 2.45));
    const diamondPts = [[0, 0.068 * S], [0.052 * S, 0], [0, -0.068 * S], [-0.052 * S, 0]];
    const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rSpokeMid;
        const cy = Math.sin(ang) * L.rSpokeMid;

        const spoke = makeMesh(`card_gear_spoke_${i + 1}`, spokeGeo, matSteel);
        spoke.position.set(cx, cy, 0);
        spoke.rotation.z = ang;
        gearPivot.add(spoke);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'f' : 'b';
            const med = makeMesh(`card_gear_medallion_${i + 1}_${side}`, medallionGeo, i % 2 === 0 ? matEnamel : matBrass);
            med.position.set(cx, cy, sgn * (L.spokeDepth * 0.5 + 0.008 * S));
            med.rotation.z = ang;
            gearPivot.add(med);
        }
    }
    spokeGeo.dispose();
    medallionGeo.dispose();

    const rivetCount = 6;
    const rivetGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let r = 0; r < rivetCount; r++) {
        const ang = ((r + 0.5) / rivetCount) * Math.PI * 2;
        const rx = Math.cos(ang) * L.rRimMid;
        const ry = Math.sin(ang) * L.rRimMid;
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'f' : 'b';
            const bolt = makeMesh(`card_gear_rivet_${r + 1}_${side}`, rivetGeo, matBrass);
            bolt.position.set(rx, ry, sgn * 0.112 * S);
            if (sgn < 0) bolt.rotation.y = Math.PI;
            gearPivot.add(bolt);
        }
    }
    rivetGeo.dispose();

    const hubCoreGeo = makeLatheProfile([
        [0, -L.hubHalfD],
        [L.rHub, -L.hubHalfD],
        [L.rHub, L.hubHalfD],
        [0, L.hubHalfD]
    ], 20);
    hubCoreGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('card_gear_hub_core', hubCoreGeo, matHub)));
    hubCoreGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, 0],
        [L.rHubCap + 0.022 * S, 0],
        [L.rHubCap + 0.022 * S, 0.016 * S],
        [L.rHubCap, 0.032 * S],
        [0, 0.032 * S]
    ], 20);
    hubCapGeo.rotateX(Math.PI * 0.5);

    const hubCapF = markNamedPart(makeMesh('card_gear_hub_cap_f', hubCapGeo, matBrass));
    hubCapF.position.set(0, 0, L.hubHalfD - 0.008 * S);
    gearPivot.add(hubCapF);

    const hubCapB = markNamedPart(makeMesh('card_gear_hub_cap_b', hubCapGeo, matBrass));
    hubCapB.position.set(0, 0, -(L.hubHalfD - 0.008 * S));
    hubCapB.rotation.y = Math.PI;
    gearPivot.add(hubCapB);
    hubCapGeo.dispose();

    const axleSleeveGeo = makeLatheProfile([
        [0, -L.axleHalfD],
        [0.088 * S, -L.axleHalfD],
        [0.088 * S, -L.hubHalfD + 0.01 * S],
        [0, -L.hubHalfD + 0.01 * S]
    ], 14);
    axleSleeveGeo.rotateX(Math.PI * 0.5);
    const axleB = makeMesh('card_gear_axle_collar_b', axleSleeveGeo, matSteel);
    const axleF = makeMesh('card_gear_axle_collar_f', axleSleeveGeo, matSteel);
    axleF.rotation.y = Math.PI;
    gearPivot.add(axleB, axleF);
    axleSleeveGeo.dispose();

    const matDial = makeCanvasDecal('mat_card_gear_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        ctx2d.fillStyle = '#191D24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let t = 0; t < 12; t++) {
            const a = (t / 12) * Math.PI * 2;
            const r0 = t % 3 === 0 ? r * 0.72 : r * 0.80;
            const r1 = r * 0.88;
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = t % 3 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }

        const suits = [
            { sym: '♠', col: '#FFF6E5', x: cx, y: cy - r * 0.36 },
            { sym: '♥', col: '#FF4B5C', x: cx + r * 0.36, y: cy + 8 },
            { sym: '♣', col: '#FFF6E5', x: cx, y: cy + r * 0.42 },
            { sym: '♦', col: '#FF4B5C', x: cx - r * 0.36, y: cy + 8 }
        ];
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 54px serif';
        for (const s of suits) {
            ctx2d.fillStyle = s.col;
            ctx2d.fillText(s.sym, s.x, s.y, 64);
        }

        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const dialSize = L.rHubCap * 1.74;
    mountSurfaceDecal('card_gear_dial_f', hubCapF, matDial, [dialSize, dialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: gearPivot
    });
    mountSurfaceDecal('card_gear_dial_b', hubCapB, matDial, [dialSize, dialSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: gearPivot
    });

    if (L.hasEscapementRing) {
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
            role: 'escapement_ring',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const escRingGeo = new THREE.TorusGeometry(L.rEscapement, 0.018 * S, 8, 28);
        const escLugGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.5);
        const escStrutLen = (L.rEscapement - L.rHub) + 0.03 * S;
        const escStrutGeo = makeRoundedBox(escStrutLen, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const jewelGeo = new THREE.OctahedronGeometry(0.026 * S, 1);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'f' : 'b';
            const zRing = sgn * 0.112 * S;
            const ringMesh = makeMesh(`card_escapement_ring_${side}`, escRingGeo, matBrass);
            ringMesh.position.set(0, 0, zRing);
            ringInnerPivot.add(ringMesh);

            for (let k = 0; k < 4; k++) {
                const ang = ((k + 0.5) / 4) * Math.PI * 2;
                const sx = Math.cos(ang) * ((L.rHub + L.rEscapement) * 0.5);
                const sy = Math.sin(ang) * ((L.rHub + L.rEscapement) * 0.5);
                const strut = makeMesh(`card_escapement_strut_${k + 1}_${side}`, escStrutGeo, matSteel);
                strut.position.set(sx, sy, zRing);
                strut.rotation.z = ang;
                ringInnerPivot.add(strut);

                const lx = Math.cos(ang) * L.rEscapement;
                const ly = Math.sin(ang) * L.rEscapement;
                const lug = makeMesh(`card_escapement_lug_${k + 1}_${side}`, escLugGeo, matHub);
                lug.position.set(lx, ly, zRing);
                lug.rotation.z = ang;
                ringInnerPivot.add(lug);

                const jewel = makeMesh(`card_escapement_jewel_${k + 1}_${side}`, jewelGeo, matGlow, false);
                jewel.position.set(lx, ly, zRing + sgn * 0.018 * S);
                ringInnerPivot.add(jewel);
            }
        }
        escRingGeo.dispose();
        escLugGeo.dispose();
        escStrutGeo.dispose();
        jewelGeo.dispose();
    }

    addSocket('port_a', animGroup, [0, 0, -L.axleHalfD], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, 0, L.axleHalfD], [0, 0, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_card_gear_wheel', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}