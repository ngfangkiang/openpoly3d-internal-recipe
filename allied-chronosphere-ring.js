// Asset: allied_chronosphere_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Allied Chronosphere Ring — concentric counter-rotating chronal portal machinery with armored A-frame pylons, phase-coil emitters, asymmetric coolant manifold & levitating singularity core.

export const meta = {
    id: 'allied_chronosphere_ring',
    name: 'Allied Chronosphere Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['chronosphere', 'ring', 'allied', 'superweapon', 'teleporter', 'scifi', 'machinery', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'arctic_chrono', 'brass_prototype'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        emitterCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasInnerGimbal: { type: 'boolean', group: 'structure', default: true },
        hasCoolantManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Cobalt Array',
            values: { colorway: 'allied_cobalt', accentColor: '', emitterCount: 6, hasInnerGimbal: true, hasCoolantManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Relay',
            values: { colorway: 'arctic_chrono', accentColor: '', emitterCount: 4, hasInnerGimbal: false, hasCoolantManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Prototype Heavy Chrono',
            values: { colorway: 'brass_prototype', accentColor: '', emitterCount: 8, hasInnerGimbal: true, hasCoolantManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Chrono Surge',
            values: { colorway: 'allied_cobalt', accentColor: '#00E5FF', emitterCount: 6, hasInnerGimbal: true, hasCoolantManifold: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Bore Arctic Ring',
            values: { colorway: 'arctic_chrono', accentColor: '#3B82F6', emitterCount: 6, hasInnerGimbal: false, hasCoolantManifold: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['allied_prism_tower', 'allied_chrono_conduit', 'allied_power_capacitor', 'allied_chrono_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'arctic_chrono', 'brass_prototype'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const emitterCount = clampInt(options.emitterCount, 4, 8, 6);
    const hasInnerGimbal = options.hasInnerGimbal !== undefined ? Boolean(options.hasInnerGimbal) : true;
    const hasCoolantManifold = options.hasCoolantManifold !== undefined ? Boolean(options.hasCoolantManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, emitterCount, hasInnerGimbal, hasCoolantManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        allied_cobalt: {
            armor: '#2F6FD6',
            frame: '#3A414A',
            outerMetal: '#B8C4D0',
            innerMetal: '#DCE6F0',
            coil: '#D4A24C',
            base: '#4C535E',
            glow: '#00E5FF'
        },
        arctic_chrono: {
            armor: '#DCE6F2',
            frame: '#3D4B5C',
            outerMetal: '#8DA4BD',
            innerMetal: '#EAF2FA',
            coil: '#56A3D9',
            base: '#46505C',
            glow: '#38BDF8'
        },
        brass_prototype: {
            armor: '#4A5A6A',
            frame: '#343A42',
            outerMetal: '#C99B4E',
            innerMetal: '#E0C078',
            coil: '#B86B35',
            base: '#3C3E44',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        emitterCount,
        plinthH: 0.18 * S,
        deckH: 0.08 * S,
        deckTopY: 0.26 * S,
        rPlinth: 1.22 * S,
        rDeck: 1.04 * S,
        ringCenterY: 1.22 * S,
        rStatorOut: 0.88 * S,
        rStatorIn: 0.72 * S,
        statorDepth: 0.28 * S,
        rOuterOut: 0.74 * S,
        rOuterIn: 0.54 * S,
        outerDepth: 0.17 * S,
        rInnerOut: 0.555 * S,
        rInnerIn: 0.39 * S,
        innerDepth: 0.11 * S,
        rCore: 0.15 * S,
        pylonX: 0.94 * S,
        portY: 0.44 * S,
        portX: 1.08 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const makeCirclePts = (radius, segs, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const t = (i / segs) * Math.PI * 2;
            const ang = cw ? -t : t;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const matBase = makeMat('mat_chrono_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matArmor = makeMat('mat_chrono_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.18,
        hdrMetalness: 0.36,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_chrono_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matRingOuter = makeMat('mat_chrono_ring_outer', 'metal_hardware', {
        color: pal.outerMetal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matRingInner = makeMat('mat_chrono_ring_inner', 'metal_hardware', {
        color: pal.innerMetal,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCoil = makeMat('mat_chrono_coil', 'metal_hardware', {
        color: pal.coil,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_chrono_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_chrono_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        aoAxis: 'radial_z',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_chrono_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        aoAxis: 'radial_y',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.80 : 0.55,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.35] });

    const matScreenDecal = makeCanvasDecal('mat_chrono_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.14, 0, Math.PI * 1.5);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2F1FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHRONO READY', w * 0.5, h * 0.84, w - 28);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_chrono_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18263A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE6F2';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.64, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.36, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.15
    });

    const matGaugeDecal = makeCanvasDecal('mat_chrono_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chrono_base) matByName.mat_chrono_base.color.set(p.base);
        if (matByName.mat_chrono_armor) matByName.mat_chrono_armor.color.set(p.armor);
        if (matByName.mat_chrono_frame) matByName.mat_chrono_frame.color.set(p.frame);
        if (matByName.mat_chrono_ring_outer) matByName.mat_chrono_ring_outer.color.set(p.outerMetal);
        if (matByName.mat_chrono_ring_inner) matByName.mat_chrono_ring_inner.color.set(p.innerMetal);
        if (matByName.mat_chrono_coil) matByName.mat_chrono_coil.color.set(p.coil);
        if (matByName.mat_chrono_glow) {
            matByName.mat_chrono_glow.color.set(g);
            setDayEmissive(matByName.mat_chrono_glow, g, 0.38);
            setNightEmissive(matByName.mat_chrono_glow, g, 1.65);
        }
        if (matByName.mat_chrono_core) {
            matByName.mat_chrono_core.color.set(g);
            setDayEmissive(matByName.mat_chrono_core, g, 0.55);
            setNightEmissive(matByName.mat_chrono_core, g, 1.80);
        }
    });

    // 1. Octagonal Heavy Plinth & Stepped Armored Deck
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.028 * S, {
        axis: 'y',
        bevelSegments: 2
    }));
    const plinthBase = markNamedPart(makeMesh('chrono_plinth_base', plinthGeo, matBase));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDeck), L.deckH, 0.018 * S, {
        axis: 'y',
        bevelSegments: 2
    }));
    const deckPlate = markNamedPart(makeMesh('chrono_deck_plate', deckGeo, matFrame));
    deckPlate.position.set(0, L.plinthH + L.deckH * 0.5, 0);
    animGroup.add(deckPlate);

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.38 * S, 0.025 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.042 * S, 0.032 * S],
        [0.028 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ox = Math.cos(ang) * (L.rPlinth * 0.88);
        const oz = Math.sin(ang) * (L.rPlinth * 0.88);
        const foot = makeMesh(`chrono_outrigger_${i + 1}`, outriggerGeo, matArmor);
        foot.position.set(ox, 0.075 * S, oz);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
        const bolt = makeMesh(`chrono_anchor_bolt_${i + 1}`, boltGeo, matRingOuter);
        bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.94), 0.14 * S, Math.sin(ang) * (L.rPlinth * 0.94));
        animGroup.add(bolt);
    }
    outriggerGeo.dispose();
    boltGeo.dispose();

    // 2. Stationary Armored Stator Ring & Base Cradle
    const ringSegs = lodSeg(32, 20);
    const statorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(L.rStatorOut, ringSegs, false),
        L.statorDepth,
        0.024 * S,
        { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rStatorIn, ringSegs, true)] }
    ));
    const statorRing = markNamedPart(makeMesh('chrono_stator_ring', statorGeo, matArmor));
    statorRing.position.set(0, L.ringCenterY, 0);
    animGroup.add(statorRing);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.28 * S, 0.44 * S, 0.032 * S, 2, L.smooth));
    const statorCradle = markNamedPart(makeMesh('chrono_stator_cradle', cradleGeo, matFrame));
    statorCradle.position.set(0, L.deckTopY + 0.13 * S, 0);
    animGroup.add(statorCradle);

    // 3. Twin Armored A-Frame Support Pylons, Trunnion Hubs, Rear Fins & Pipe Ports
    const pylonPts = [
        [-0.36 * S, 0],
        [0.36 * S, 0],
        [0.24 * S, 1.06 * S],
        [-0.24 * S, 1.06 * S]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonPts, 0.24 * S, 0.024 * S, {
        axis: 'x',
        bevelSegments: 2
    }));
    const hubGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.16 * S, 0.10 * S],
        [0.12 * S, 0.15 * S],
        [0, 0.15 * S]
    ], 14);
    const portGeo = makeLatheProfile([
        [0.075 * S, 0],
        [0.135 * S, 0],
        [0.135 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.16 * S],
        [0.075 * S, 0.16 * S]
    ], 12);
    const finGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);

    let pylonL = null;
    let pylonR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pylon = markNamedPart(makeMesh(`chrono_pylon_${tag}`, pylonGeo, matArmor));
        pylon.position.set(sgn * L.pylonX, L.deckTopY - 0.02 * S, 0);
        animGroup.add(pylon);
        if (sgn > 0) pylonL = pylon;
        else pylonR = pylon;

        const hub = makeMesh(`chrono_trunnion_hub_${tag}`, hubGeo, matFrame);
        hub.rotation.z = -sgn * Math.PI * 0.5;
        hub.position.set(sgn * (L.pylonX + 0.06 * S), L.ringCenterY, 0);
        animGroup.add(hub);

        makeStrutBetween(`chrono_strut_front_${tag}`,
            [sgn * (L.pylonX + 0.04 * S), L.deckTopY + 0.04 * S, 0.52 * S],
            [sgn * (L.pylonX - 0.02 * S), L.ringCenterY - 0.24 * S, 0.18 * S],
            [0.042 * S, 0.036 * S], matFrame, { embed: 0.025 * S, parent: animGroup });

        makeStrutBetween(`chrono_strut_rear_${tag}`,
            [sgn * (L.pylonX + 0.04 * S), L.deckTopY + 0.04 * S, -0.52 * S],
            [sgn * (L.pylonX - 0.02 * S), L.ringCenterY - 0.24 * S, -0.18 * S],
            [0.042 * S, 0.036 * S], matFrame, { embed: 0.025 * S, parent: animGroup });

        const port = markNamedPart(makeMesh(`chrono_pipe_port_${tag}`, portGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.pylonX + 0.04 * S), L.portY, 0);
        animGroup.add(port);

        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`chrono_pylon_fin_${tag}_${f + 1}`, finGeo, matFrame);
            fin.position.set(sgn * L.pylonX, L.deckTopY + 0.24 * S + f * 0.18 * S, -0.34 * S);
            animGroup.add(fin);
        }

        mountSurfaceDecal(`chrono_pylon_emblem_${tag}`, pylon, matEmblemDecal, [0.22 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x',
            shape: 'circle',
            offsetUV: [0, 0.10 * S],
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });
    }
    pylonGeo.dispose();
    hubGeo.dispose();
    portGeo.dispose();
    finGeo.dispose();

    // 4. Top Crown Stabilizer Array & Warning Beacons (Top-Down Polish)
    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.34 * S, 0.024 * S, 2, L.smooth));
    const crownCap = markNamedPart(makeMesh('chrono_crown_cap', crownCapGeo, matFrame));
    crownCap.position.set(0, L.ringCenterY + L.rStatorOut + 0.03 * S, 0);
    animGroup.add(crownCap);

    const spireGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0],
        [0.042 * S, 0.12 * S],
        [0.052 * S, 0.14 * S],
        [0.028 * S, 0.22 * S],
        [0.018 * S, 0.28 * S],
        [0, 0.30 * S]
    ], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spire = makeMesh(`chrono_crown_spire_${tag}`, spireGeo, matRingOuter);
        spire.position.set(sgn * 0.18 * S, L.ringCenterY + L.rStatorOut + 0.08 * S, 0);
        animGroup.add(spire);
        const bulb = makeMesh(`chrono_crown_beacon_${tag}`, beaconBulbGeo, matGlow, false);
        bulb.position.set(sgn * 0.18 * S, L.ringCenterY + L.rStatorOut + 0.39 * S, 0);
        animGroup.add(bulb);
    }
    spireGeo.dispose();
    beaconBulbGeo.dispose();

    // 5. Front-Left Tactical Control Console (Asymmetric Front Detail)
    const consoleBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.56 * S, 0.28 * S, 0.045 * S, 0.032 * S, 0.014 * S, {
        upAxis: '+z'
    }));
    const consolePedestal = markNamedPart(makeMesh('chrono_control_console', consoleBodyGeo, matFrame));
    consolePedestal.position.set(-0.56 * S, L.deckTopY + 0.26 * S, 0.62 * S);
    animGroup.add(consolePedestal);

    mountSurfaceDecal('chrono_console_screen', consolePedestal, matScreenDecal, [0.24 * S, 0.24 * S], {
        face: '+z',
        offsetUV: [0, 0.08 * S],
        surfaceOffset: 0.005 * S,
        insideRecess: true,
        recessDepth: 0.030 * S,
        parent: animGroup
    });

    const consoleGlass = makeMesh('chrono_console_glass', makeRoundedBox(0.25 * S, 0.25 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlass, false);
    consoleGlass.position.set(-0.56 * S, L.deckTopY + 0.34 * S, 0.62 * S + 0.132 * S);
    animGroup.add(consoleGlass);

    // 6. Optional Asymmetric Rear-Right Coolant Manifold & Pressure Gauge
    if (hasCoolantManifold) {
        const tankGeo = makeLatheProfile([
            [0, 0],
            [0.16 * S, 0],
            [0.18 * S, 0.06 * S],
            [0.18 * S, 0.68 * S],
            [0.14 * S, 0.76 * S],
            [0.08 * S, 0.80 * S],
            [0, 0.80 * S]
        ], 16);
        const coolantTank = markNamedPart(makeMesh('chrono_coolant_tank', tankGeo, matArmor));
        coolantTank.position.set(0.76 * S, L.deckTopY - 0.02 * S, -0.58 * S);
        animGroup.add(coolantTank);
        tankGeo.dispose();

        const tankBandGeo = new THREE.TorusGeometry(0.185 * S, 0.018 * S, 8, 16);
        tankBandGeo.rotateX(Math.PI * 0.5);
        for (const by of [0.22 * S, 0.54 * S]) {
            const band = makeMesh(`chrono_tank_band_${by > 0.3 * S ? 'top' : 'bot'}`, tankBandGeo, matFrame);
            band.position.set(0.76 * S, L.deckTopY + by, -0.58 * S);
            animGroup.add(band);
        }
        tankBandGeo.dispose();

        const conduitGeo = makeTaperedTube([
            [0.76 * S, L.deckTopY + 0.72 * S, -0.58 * S],
            [0.86 * S, L.deckTopY + 0.86 * S, -0.44 * S],
            [0.92 * S, L.deckTopY + 0.78 * S, -0.18 * S],
            [0.92 * S, L.deckTopY + 0.70 * S, -0.02 * S]
        ], [0.055 * S, 0.052 * S, 0.052 * S, 0.055 * S], 14, 10);
        const conduit = markNamedPart(makeMesh('chrono_coolant_conduit', conduitGeo, matFrame));
        animGroup.add(conduit);
        conduitGeo.dispose();

        const dialBodyGeo = makeLatheProfile([
            [0, 0],
            [0.11 * S, 0],
            [0.11 * S, 0.05 * S],
            [0.095 * S, 0.06 * S],
            [0, 0.06 * S]
        ], 14);
        dialBodyGeo.rotateX(Math.PI * 0.5);
        const dialBody = makeMesh('chrono_gauge_housing', dialBodyGeo, matFrame);
        dialBody.position.set(0.76 * S, L.deckTopY + 0.42 * S, -0.40 * S);
        animGroup.add(dialBody);
        dialBodyGeo.dispose();

        mountSurfaceDecal('chrono_pressure_gauge', dialBody, matGaugeDecal, [0.16 * S, 0.16 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });
    }

    // 7. Primary Counter-Rotating Outer Chronosphere Ring (Z-Spin, radial_z AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerCogPts = makeCogPoints(emitterCount * 3, L.rOuterOut, L.rOuterOut - 0.045 * S, 0.48);
    const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerCogPts, L.outerDepth, 0.016 * S, {
        axis: 'z',
        bevelSegments: 2,
        holes: [makeCirclePts(L.rOuterIn, ringSegs, true)]
    }));
    ringOuterPivot.add(markNamedPart(makeMesh('chrono_outer_rotor', outerRingGeo, matRingOuter)));
    outerRingGeo.dispose();

    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.21 * S, 0.018 * S, 2, L.smooth));
    const coilStackGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.052 * S, 0.04 * S],
        [0.040 * S, 0.05 * S],
        [0.052 * S, 0.06 * S],
        [0.052 * S, 0.10 * S],
        [0.036 * S, 0.12 * S],
        [0, 0.12 * S]
    ], 10);
    const tipGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);

    const rPodCenter = (L.rOuterIn + L.rOuterOut) * 0.5;
    for (let i = 0; i < emitterCount; i++) {
        const ang = (i / emitterCount) * Math.PI * 2;
        const cx = Math.cos(ang) * rPodCenter;
        const cy = Math.sin(ang) * rPodCenter;

        const pod = makeMesh(`chrono_emitter_pod_${i + 1}`, podBodyGeo, matFrame);
        pod.position.set(cx, cy, 0);
        pod.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(pod);

        const coil = makeMesh(`chrono_emitter_coil_${i + 1}`, coilStackGeo, matCoil);
        coil.position.set(Math.cos(ang) * (L.rOuterIn + 0.02 * S), Math.sin(ang) * (L.rOuterIn + 0.02 * S), 0);
        coil.rotation.z = ang + Math.PI * 0.5;
        ringOuterPivot.add(coil);

        const tip = makeMesh(`chrono_emitter_tip_${i + 1}`, tipGeo, matGlow, false);
        tip.position.set(Math.cos(ang) * (L.rOuterIn - 0.10 * S), Math.sin(ang) * (L.rOuterIn - 0.10 * S), 0);
        ringOuterPivot.add(tip);
    }
    podBodyGeo.dispose();
    coilStackGeo.dispose();
    tipGeo.dispose();

    // 8. Optional Counter-Rotating Inner Chronal Gimbal Ring (Z-Spin, radial_z AO)
    if (hasInnerGimbal) {
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const innerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCirclePts(L.rInnerOut, ringSegs, false),
            L.innerDepth,
            0.014 * S,
            { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rInnerIn, ringSegs, true)] }
        ));
        ringInnerPivot.add(markNamedPart(makeMesh('chrono_inner_gimbal', innerRingGeo, matRingInner)));
        innerRingGeo.dispose();

        const needleGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.024 * S, 0.10 * S],
            [0.010 * S, 0.16 * S],
            [0, 0.17 * S]
        ], 8);
        const arcNodeGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const needle = makeMesh(`chrono_focus_needle_${i + 1}`, needleGeo, matCoil);
            needle.position.set(Math.cos(ang) * (L.rInnerIn + 0.02 * S), Math.sin(ang) * (L.rInnerIn + 0.02 * S), 0);
            needle.rotation.z = ang + Math.PI * 0.5;
            ringInnerPivot.add(needle);

            const arcNode = makeMesh(`chrono_arc_node_${i + 1}`, arcNodeGeo, matGlow, false);
            arcNode.position.set(Math.cos(ang) * (L.rInnerIn - 0.14 * S), Math.sin(ang) * (L.rInnerIn - 0.14 * S), 0);
            ringInnerPivot.add(arcNode);
        }
        needleGeo.dispose();
        arcNodeGeo.dispose();
    }

    // 9. Levitating Central Chronal Singularity Core (core_pivot, Y-Spin, radial_y AO)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 1.2 }
    }));

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const coreCrystal = markNamedPart(makeMesh('chrono_singularity_core', coreCrystalGeo, matCore, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const waveGeo = makeShockwaveRingGeo(L.rCore * 1.18, L.rCore * 1.62, 0.04 * S, {
        radialSeg: 20,
        ringSeg: 2,
        waveCount: 4,
        waveAmp: 0.012 * S
    });
    const coreWave = makeMesh('chrono_energy_halo', waveGeo, matGlass, false);
    coreWave.userData.allowFloat = true;
    corePivot.add(coreWave);
    waveGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([plinthBase, deckPlate], { name: 'col_chrono_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([statorRing, pylonL, pylonR], { name: 'col_chrono_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crownCap], { name: 'col_chrono_crown', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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