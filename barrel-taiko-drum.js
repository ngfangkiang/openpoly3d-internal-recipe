// Asset: barrel_taiko_drum | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Description: A traditional Japanese barrel-shaped taiko drum mounted on a wooden stand.
// It uses interactive_prop and static_diorama for authentic acoustic visual feedback.

export const meta = {
    id: 'barrel_taiko_drum',
    name: 'Barrel Taiko Drum',
    pack: 'feudal_japan',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.55,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'instrument_acoustic', 'customizable_colorway', 'vfx_emitter'],
    sceneTags: ['feudal_japan', 'drum', 'taiko', 'barrel', 'instrument', 'musical', 'prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    socketDescriptions: {
        drumstick_socket_l: 'Left socket to store or mount a drumstick (bachi)',
        drumstick_socket_r: 'Right socket to store or mount a drumstick (bachi)',
        vfx_acoustic_emitter: 'Top center point on the drum skin for playing and ripple VFX'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'crimson_lacquer',
            options: ['crimson_lacquer', 'artisan_keyaki', 'shogun_black']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        drumRadius: {
            type: 'number',
            group: 'proportion',
            default: 0.38,
            min: 0.32,
            max: 0.46,
            step: 0.02
        },
        drumHeight: {
            type: 'number',
            group: 'proportion',
            default: 0.62,
            min: 0.50,
            max: 0.76,
            step: 0.04
        },
        hasDecorativeRopes: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        drumTension: {
            type: 'number',
            group: 'state',
            default: 0.8,
            min: 0.5,
            max: 1.0,
            step: 0.1
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.75,
            max: 1.35,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Crimson Lacquer Taiko',
            values: { colorway: 'crimson_lacquer', accentColor: '', drumRadius: 0.38, drumHeight: 0.62, hasDecorativeRopes: true, drumTension: 0.8, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Shinto Shrine Drum',
            values: { colorway: 'artisan_keyaki', accentColor: '', drumRadius: 0.32, drumHeight: 0.50, hasDecorativeRopes: false, drumTension: 0.9, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'O-Daiko Festival Giant',
            values: { colorway: 'shogun_black', accentColor: '', drumRadius: 0.46, drumHeight: 0.76, hasDecorativeRopes: true, drumTension: 0.7, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Arcane Festival Beacon',
            values: { colorway: 'crimson_lacquer', accentColor: '#FF3B6B', drumRadius: 0.40, drumHeight: 0.64, hasDecorativeRopes: true, drumTension: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Imperial Palace Ritual Drum',
            values: { colorway: 'shogun_black', accentColor: '#D4A24C', drumRadius: 0.42, drumHeight: 0.70, hasDecorativeRopes: true, drumTension: 0.8, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'shinto_shrine_gate',
        'samurai_armor_rack',
        'japanese_hanging_lantern',
        'wooden_bachi_drumsticks'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_lacquer', 'artisan_keyaki', 'shogun_black'], 'crimson_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rDrum = clamp(options.drumRadius, 0.32, 0.46, 0.38);
    const hDrum = clamp(options.drumHeight, 0.50, 0.76, 0.62);
    const hasDecorativeRopes = options.hasDecorativeRopes !== undefined ? Boolean(options.hasDecorativeRopes) : true;
    const drumTension = clamp(options.drumTension, 0.5, 1.0, 0.8);
    const nightMode = Boolean(options.nightMode);
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({
        colorway, accentColor, drumRadius: rDrum, drumHeight: hDrum, hasDecorativeRopes, drumTension, nightMode, scale: scaleVal
    });

    const PALETTES = {
        crimson_lacquer: { body: '#A62626', skin: '#EED9B3', wood: '#3B2314', iron: '#333A42', accent: '#D4A24C', glow: '#FF3B6B' },
        artisan_keyaki:  { body: '#8C4F2B', skin: '#F5E6CC', wood: '#4A2E1B', iron: '#424A52', accent: '#E6B84C', glow: '#FF9E2C' },
        shogun_black:    { body: '#1F1F1F', skin: '#E0CFA2', wood: '#291D15', iron: '#2D333B', accent: '#C4943B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const standH = 0.35 * S;
    const drumY = standH + (rDrum * S);
    const L = strictLayout({ S, rDrum: rDrum * S, hDrum: hDrum * S, standH, drumY });

    // Materials
    const matBody = makeMat('mat_taiko_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.08 });
    const matSkin = makeMat('mat_taiko_skin', 'organic_skin', { color: pal.skin, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matWood = makeMat('mat_taiko_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02 });
    const matIron = makeMat('mat_taiko_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88 });
    const matAccent = makeMat('mat_taiko_accent', 'metal_hardware', { color: pal.accent, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_taiko_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_lacquer;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_taiko_body) matByName.mat_taiko_body.color.set(p.body);
        if (matByName.mat_taiko_skin) matByName.mat_taiko_skin.color.set(p.skin);
        if (matByName.mat_taiko_wood) matByName.mat_taiko_wood.color.set(p.wood);
        if (matByName.mat_taiko_iron) matByName.mat_taiko_iron.color.set(p.iron);
        if (matByName.mat_taiko_accent) matByName.mat_taiko_accent.color.set(p.accent);
        if (matByName.mat_taiko_glow) {
            matByName.mat_taiko_glow.color.set(gHex);
            setDayEmissive(matByName.mat_taiko_glow, gHex, 0.20);
            setNightEmissive(matByName.mat_taiko_glow, gHex, 1.40);
        }
    });

    // Main Drum Group (rotated to sit horizontally on stand)
    const drumGroup = makeOffsetGroup(animGroup, 'taiko_drum_body', { rot: [0, 0, 0], pos: [0, L.drumY, 0] });

    // Drum Lathe Profile (classic bulge barrel shape)
    const segments = 24;
    const halfH = L.hDrum * 0.5;
    const rCap = L.rDrum * 0.84;
    const lathePoints = [];
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = -halfH + t * L.hDrum;
        const x = t * Math.PI;
        const r = rCap + (L.rDrum - rCap) * Math.sin(x);
        lathePoints.push([r, y]);
    }
    // Cap endpoints for watertight geometry
    lathePoints.unshift([0, -halfH]);
    lathePoints.push([0, halfH]);

    const drumBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(lathePoints, segments));
    const drumBodyMesh = markNamedPart(makeMesh('taiko_barrel_body', drumBodyGeo, matBody));
    drumBodyMesh.rotation.x = Math.PI / 2; // Lie barrel flat along Z axis
    drumGroup.add(drumBodyMesh);
    drumBodyGeo.dispose();

    // Drum Skins (Membranes on both ends)
    const skinGeo = new THREE.CylinderGeometry(rCap * 0.98, rCap * 0.98, 0.016 * S, 24);
    const skinOffsetZ = halfH + 0.004 * S;
    for (const [sIdx, sz] of [[1, -1], [2, 1]]) {
        const skin = markNamedPart(makeMesh(`taiko_skin_${sIdx}`, skinGeo, matSkin));
        skin.rotation.x = Math.PI / 2;
        skin.position.set(0, 0, sz * skinOffsetZ);
        drumGroup.add(skin);
    }
    skinGeo.dispose();

    // Drum Rings (Hoops binding the hide at both ends)
    const hoopGeo = new THREE.TorusGeometry(rCap + 0.008 * S, 0.018 * S, 8, 24);
    for (const [hIdx, hz] of [[1, -halfH + 0.008 * S], [2, halfH - 0.008 * S]]) {
        const hoop = makeMesh(`taiko_hoop_${hIdx}`, hoopGeo, matAccent);
        hoop.position.set(0, 0, hz);
        drumGroup.add(hoop);
    }
    hoopGeo.dispose();

    // Decorative Drum Studs (Rivets / Byou fixing the drum skin)
    const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const studCount = 16;
    for (const [hIdx, hz] of [[1, -halfH + 0.024 * S], [2, halfH - 0.024 * S]]) {
        for (let i = 0; i < studCount; i++) {
            const angle = (i / studCount) * Math.PI * 2;
            const sx = Math.cos(angle) * (rCap + 0.004 * S);
            const sy = Math.sin(angle) * (rCap + 0.004 * S);
            const stud = makeMesh(`taiko_stud_${hIdx}_${i}`, studGeo, matAccent);
            stud.position.set(sx, sy, hz);
            stud.lookAt(new THREE.Vector3(0, 0, hz));
            drumGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Side Handles (Metal handles for carrying the heavy drum)
    const handleBaseGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.012 * S, 0.006 * S, 2, 2.5);
    const handleRingGeo = new THREE.TorusGeometry(0.045 * S, 0.009 * S, 6, 16);
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const hBase = makeMesh(`taiko_handle_base_${side}`, handleBaseGeo, matIron);
        hBase.position.set(sgn * (L.rDrum + 0.004 * S), 0, 0);
        hBase.rotation.y = sgn * (Math.PI / 2);
        drumGroup.add(hBase);

        const hRing = makeMesh(`taiko_handle_ring_${side}`, handleRingGeo, matIron);
        hRing.position.set(sgn * (L.rDrum + 0.02 * S), -0.025 * S, 0);
        hRing.rotation.y = sgn * (Math.PI / 2);
        drumGroup.add(hRing);
    }
    handleBaseGeo.dispose(); handleRingGeo.dispose();

    // Decorative mitsudomoe crest on front drum skin
    const matMitsuDecal = makeCanvasDecal('mat_mitsu_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EED9B3';
        ctx2d.fillRect(0, 0, w, h);
        
        // Draw Mitsudomoe crest using simple procedural shapes
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.38;
        
        ctx2d.strokeStyle = '#000000';
        ctx2d.lineWidth = 4;
        
        // Dynamic trio swirls (Mitsudomoe)
        for (let i = 0; i < 3; i++) {
            const angle = (i * Math.PI * 2) / 3;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(angle);
            
            ctx2d.fillStyle = '#1F1F1F';
            ctx2d.beginPath();
            ctx2d.arc(0, -r * 0.45, r * 0.45, 0, Math.PI, true);
            ctx2d.arc(0, 0, r, Math.PI * 1.5, Math.PI * 0.5, false);
            ctx2d.arc(0, r * 0.55, r * 0.55, Math.PI * 0.5, Math.PI * 1.5, true);
            ctx2d.fill();
            ctx2d.restore();
        }
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.05 });

    // Mount crest on front-facing skin
    const frontSkinRef = drumGroup.getObjectByName('taiko_skin_2');
    if (frontSkinRef) {
        mountSurfaceDecal('taiko_front_crest', frontSkinRef, matMitsuDecal, [rCap * 1.4 * S, rCap * 1.4 * S], {
            face: '+y',
            surfaceOffset: 0.002 * S,
            parent: drumGroup
        });
    }

    // Wooden stand construction (Authentic Japanese Taiko Stand / Sanbongashi)
    const standGroup = makeOffsetGroup(animGroup, 'taiko_stand', { rot: [0, 0, 0], pos: [0, 0, 0] });
    
    // Main vertical support pillars
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.drumY, 0.06 * S, 0.010 * S, 1, 2.6));
    const leftPillar = makeMesh('stand_pillar_l', pillarGeo, matWood);
    leftPillar.position.set(-L.rDrum - 0.04 * S, L.drumY * 0.5, 0);
    const rightPillar = makeMesh('stand_pillar_r', pillarGeo, matWood);
    rightPillar.position.set(L.rDrum + 0.04 * S, L.drumY * 0.5, 0);
    standGroup.add(leftPillar, rightPillar);
    pillarGeo.dispose();

    // Bottom base frame crossbeams
    const baseBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.04 * S, L.hDrum + 0.28 * S, 0.008 * S, 1, 2.6));
    const baseBeamL = makeMesh('stand_base_beam_l', baseBeamGeo, matWood);
    baseBeamL.position.set(-L.rDrum - 0.04 * S, 0.02 * S, 0);
    const baseBeamR = makeMesh('stand_base_beam_r', baseBeamGeo, matWood);
    baseBeamR.position.set(L.rDrum + 0.04 * S, 0.02 * S, 0);
    standGroup.add(baseBeamL, baseBeamR);
    baseBeamGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox((L.rDrum * 2) + 0.08 * S, 0.04 * S, 0.06 * S, 0.008 * S, 1, 2.6));
    const crossBeamF = makeMesh('stand_cross_beam_f', crossBeamGeo, matWood);
    crossBeamF.position.set(0, 0.02 * S, L.hDrum * 0.38);
    const crossBeamB = makeMesh('stand_cross_beam_b', crossBeamGeo, matWood);
    crossBeamB.position.set(0, 0.02 * S, -L.hDrum * 0.38);
    standGroup.add(crossBeamF, crossBeamB);
    crossBeamGeo.dispose();

    // Cradle arcs embracing the curved drum body
    const cradlePoints = [];
    const arcRadius = L.rDrum + 0.025 * S;
    for (let i = 0; i <= 8; i++) {
        const theta = Math.PI * 0.15 + (i / 8) * Math.PI * 0.7;
        const cx = Math.cos(theta) * arcRadius;
        const cy = L.drumY - Math.sin(theta) * arcRadius;
        cradlePoints.push(new THREE.Vector3(cx, cy, 0));
    }
    
    // Front and back cradle supports
    const cradleF = makeMesh('stand_cradle_f', makeTaperedTube(cradlePoints, 0.03 * S, 8, 4), matWood);
    cradleF.position.z = L.hDrum * 0.25;
    const cradleB = makeMesh('stand_cradle_b', makeTaperedTube(cradlePoints, 0.03 * S, 8, 4), matWood);
    cradleB.position.z = -L.hDrum * 0.25;
    standGroup.add(cradleF, cradleB);

    // Optional decorative ritual ropes (Shimenawa style) connecting drum and stand
    if (hasDecorativeRopes) {
        const matRope = makeMat('mat_taiko_rope', 'cloth_accent', { color: '#EBE4D5', roughness: 0.90, metalness: 0.02 });
        const ropeGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.drumY - 0.05 * S, 6);
        
        for (const [rIdx, rx] of [[1, -L.rDrum - 0.015 * S], [2, L.rDrum + 0.015 * S]]) {
            const rope = makeMesh(`taiko_rope_${rIdx}`, ropeGeo, matRope);
            rope.position.set(rx, L.drumY * 0.48, 0);
            standGroup.add(rope);
        }
        ropeGeo.dispose();

        // Hanging glowing talismans (Ofuda) indicating ritual power
        const ofudaGeo = makeRoundedBox(0.075 * S, 0.16 * S, 0.008 * S, 0.004 * S, 1, 2.2);
        const matOfuda = makeCanvasDecal('mat_ofuda_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#EEF2FB';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#A62626';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            
            // Faux Shinto kanji/sigil
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(w * 0.35, h * 0.22, w * 0.3, 15);
            ctx2d.fillRect(w * 0.22, h * 0.42, w * 0.56, 12);
            ctx2d.fillRect(w * 0.45, h * 0.55, w * 0.1, 40);
        }, { width: 128, height: 256, roughness: 0.88, metalness: 0.01 });

        for (const [oIdx, ox] of [[1, -L.rDrum - 0.015 * S], [2, L.rDrum + 0.015 * S]]) {
            const ofuda = makeMesh(`taiko_ofuda_${oIdx}`, ofudaGeo, matOfuda);
            ofuda.position.set(ox, L.drumY * 0.44, 0.02 * S);
            ofuda.rotation.z = oIdx === 1 ? 0.18 : -0.18;
            standGroup.add(ofuda);
        }
        ofudaGeo.dispose();
    }

    // Interactive Sockets and Colliders
    addSocket('vfx_acoustic_emitter', drumGroup, [0, 0, halfH + 0.02 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('drumstick_socket_l', standGroup, [-L.rDrum - 0.06 * S, L.drumY * 0.8, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('drumstick_socket_r', standGroup, [L.rDrum + 0.06 * S, L.drumY * 0.8, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_taiko_stand', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}