// Asset: triangular_reflex_hammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: A highly detailed, surgical Taylor-style triangular reflex hammer with a textured medical-rubber mallet head and knurled ergonomic steel grip.

export const meta = {
    id: 'triangular_reflex_hammer',
    name: 'Triangular Reflex Hammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'medical_prop', 'tactile_interact'],
    sceneTags: ['medical', 'hospital', 'hammer', 'prop', 'tool', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'legendary'] },
        rubberColor: { type: 'color', group: 'style', default: '#C93B4B' }, // Classic clinical red/orange rubber
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.52, step: 0.04 },
        headSize: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.18, step: 0.02 },
        knurledGrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Surgical Mallet Red', values: { rarity: 'common', rubberColor: '#C93B4B', accentColor: '', shaftLength: 0.42, headSize: 0.14, knurledGrip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pediatric Mini Hammer', values: { rarity: 'common', rubberColor: '#56A846', accentColor: '', shaftLength: 0.32, headSize: 0.10, knurledGrip: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Diagnostic Gavel', values: { rarity: 'legendary', rubberColor: '#3A414A', accentColor: '', shaftLength: 0.52, headSize: 0.18, knurledGrip: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glowing Trauma Mallet', values: { rarity: 'rare', rubberColor: '#FF3B6B', accentColor: '#00E5FF', shaftLength: 0.44, headSize: 0.14, knurledGrip: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Satin Teal Diagnostician', values: { rarity: 'rare', rubberColor: '#2F6FD6', accentColor: '', shaftLength: 0.40, headSize: 0.16, knurledGrip: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_aegis_greatsword', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'common');
    const rubberColor = typeof options.rubberColor === 'string' ? options.rubberColor.trim() : '#C93B4B';
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.32, 0.52, 0.42);
    const headSize = clamp(options.headSize, 0.10, 0.18, 0.14);
    const knurledGrip = options.knurledGrip !== undefined ? Boolean(options.knurledGrip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, rubberColor, accentColor, shaftLength, headSize, knurledGrip, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const METAL_COLORS = {
        common: { steel: '#B8C4D0', hardware: '#7A828E', core: '#3A414A' },
        rare: { steel: '#DCE4EC', hardware: '#D4A24C', core: '#6E4726' },
        legendary: { steel: '#EEF5FB', hardware: '#D4A24C', core: '#2C313A' }
    };
    const colors = METAL_COLORS[rarity] || METAL_COLORS.common;
    const glowHex = resolveHex(accentColor, '#FF3B6B');

    const L = strictLayout({
        S,
        gripLen: 0.14 * S,
        gripR: 0.016 * S,
        shaftLen: shaftLength * S,
        shaftR: 0.008 * S,
        headSz: headSize * S,
        headThickX: 0.032 * S
    });

    // PBR Roughness & Metalness ladder
    const matSteel = makeMat('mat_rf_steel', 'metal_hardware', { color: colors.steel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matHardware = makeMat('mat_rf_hardware', 'metal_hardware', { color: colors.hardware, roughness: 0.30, metalness: 0.54 });
    const matRubber = makeMat('mat_rf_rubber', 'organic_skin', { color: rubberColor, roughness: 0.85, metalness: 0.04, microKind: 'rubber' });
    const matIndicator = makeMat('mat_rf_indicator', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const c = METAL_COLORS[applied.rarity] || METAL_COLORS.common;
        const g = rHex(applied.accentColor, '#FF3B6B');
        if (matByName.mat_rf_steel) matByName.mat_rf_steel.color.set(c.steel);
        if (matByName.mat_rf_hardware) matByName.mat_rf_hardware.color.set(c.hardware);
        if (matByName.mat_rf_rubber) matByName.mat_rf_rubber.color.set(applied.rubberColor);
        if (matByName.mat_rf_indicator) {
            matByName.mat_rf_indicator.color.set(g);
            setDayEmissive(matByName.mat_rf_indicator, g, applied.nightMode ? 0.3 : 0.0);
            setNightEmissive(matByName.mat_rf_indicator, g, applied.nightMode ? 1.6 : 0.0);
        }
    });

    // 1. Grip / Handle (Bottom center of showcase grip sits at [0,0,0])
    const gripRes = buildSculptedWeaponGrip({ grip: matSteel, metal: matHardware }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: knurledGrip ? 'knurled_tactical' : 'ribbed_wood'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Tapered Core Shaft rising above the grip Y
    const shaftStartY = gripRes.topY;
    const shaftEndY = L.shaftLen;
    const shaftGeoPoints = [
        [0, shaftStartY],
        [L.shaftR * 1.35, shaftStartY],
        [L.shaftR * 1.15, shaftStartY + 0.03 * S],
        [L.shaftR * 0.95, shaftEndY - 0.06 * S],
        [L.shaftR * 1.15, shaftEndY - 0.02 * S],
        [L.shaftR * 1.45, shaftEndY],
        [0, shaftEndY]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftGeoPoints, 12), 0.1);
    const shaftMesh = markNamedPart(makeMesh('reflex_hammer_shaft', shaftGeo, matSteel));
    animGroup.add(shaftMesh);

    // 3. Triangular Mallet Head (Extruded along X)
    // Vertices of Taylor triangle in the ZY plane: base centered along Z at bottom of head, tip pointing up along +Y.
    const halfBaseZ = L.headSz * 0.5;
    const heightY = L.headSz * 0.92;
    const trianglePoints = [
        [-halfBaseZ, 0],               // bottom aft tip
        [halfBaseZ, 0],                // bottom front tip
        [0, heightY],                  // apex top point
        [-halfBaseZ * 0.2, heightY * 0.82], // back fillet
        [-halfBaseZ, 0]                // close shape
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trianglePoints, L.headThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);
    
    const headMesh = markNamedPart(makeMesh('reflex_hammer_rubber_head', headGeo, matRubber));
    headMesh.position.set(0, shaftEndY - 0.025 * S, 0); // Position at top of shaft
    animGroup.add(headMesh);

    // 4. Chrome Bracket / Clamp (Secures the triangular head to the metal shaft)
    const clampH = heightY * 0.46;
    const clampW = L.headThickX * 1.25;
    const clampD = L.headSz * 0.35;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, clampD, 0.006 * S, 2, 2.35));
    const clampMesh = markNamedPart(makeMesh('reflex_hammer_head_clamp', clampGeo, matHardware));
    clampMesh.position.set(0, shaftEndY - 0.012 * S, 0);
    animGroup.add(clampMesh);

    // Decorative rivets on the side of the bracket
    const rivetGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`bracket_rivet_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            rivet.position.set(sx * (clampW * 0.46), shaftEndY - 0.012 * S + (sz * 0.008 * S), sz * (clampD * 0.35));
            animGroup.add(rivet);
        }
    }

    // 5. Dial / Scale Decal (Gauges / medical degree index on the head bracket)
    const dialMat = makeCanvasDecal('mat_rf_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = colors.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = colors.steel;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        
        // Draw standard index lines (protractor-like reflex arcs)
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.9, w * 0.38, Math.PI, 0, false);
        ctx2d.stroke();
        
        ctx2d.fillStyle = colors.steel;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('R-A', w * 0.5, h * 0.55);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.24 });

    mountSurfaceDecal('reflex_hammer_bracket_dial', clampMesh, dialMat, [clampW * 0.72, clampH * 0.72], {
        face: '+x', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    // 6. Medical Status Indicator Gem (Emissive accent point)
    const indicatorPivot = markNamedPart(mountPivotAtLocal('indicator_pivot', animGroup, [0, shaftEndY + heightY - 0.02 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.15));
    indicatorPivot.add(makeMesh('reflex_hammer_status_gem', gemGeo, matIndicator, false));

    // Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.06 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, shaftEndY + heightY - 0.01 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_reflex_hammer_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}