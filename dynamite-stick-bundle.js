// Asset: dynamite_stick_bundle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'dynamite_stick_bundle',
    name: 'Dynamite Stick Bundle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'explosive_prop'],
    sceneTags: ['dynamite', 'explosive', 'bomb', 'loot', 'pickup', 'wild_west', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'legendary'] },
        stickCount: { type: 'select', group: 'structure', default: '3', options: ['3', '5', '7'] },
        fuseBurnProgress: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.9, step: 0.1 },
        hasGlowVFX: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Bundle', values: { rarity: 'common', stickCount: '3', fuseBurnProgress: 0.0, hasGlowVFX: false, scale: 1.0 } },
        compact_min: { label: 'Solo Firecracker', values: { rarity: 'common', stickCount: '3', fuseBurnProgress: 0.3, hasGlowVFX: false, scale: 0.85 } },
        grand_max: { label: 'Mega Demolition Pack', values: { rarity: 'legendary', stickCount: '7', fuseBurnProgress: 0.0, hasGlowVFX: true, scale: 1.15 } },
        night_or_state: { label: 'Glowing Fuse Classic', values: { rarity: 'rare', stickCount: '5', fuseBurnProgress: 0.5, hasGlowVFX: true, scale: 1.0 } },
        alt_silhouette: { label: 'Danger Zone Max', values: { rarity: 'legendary', stickCount: '7', fuseBurnProgress: 0.8, hasGlowVFX: true, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'sheriff_star_badge', 'wildwest_tnt_plunger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'common');
    const stickCountStr = pick(options.stickCount, ['3', '5', '7'], '3');
    const stickCount = parseInt(stickCountStr, 10);
    const fuseBurnProgress = clamp(options.fuseBurnProgress, 0.0, 0.9, 0.0);
    const hasGlowVFX = options.hasGlowVFX !== undefined ? Boolean(options.hasGlowVFX) : false;
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, stickCount: stickCountStr, fuseBurnProgress, hasGlowVFX, scale: S });

    // Palette Definitions (60-30-10 Color Rule)
    const PALETTES = {
        common: { wrap: '#D32F2F', strap: '#2E333B', trim: '#FFF6E5', brass: '#D4A24C' },
        rare: { wrap: '#E65100', strap: '#5A3A22', trim: '#F4C6A8', brass: '#D4A24C' },
        legendary: { wrap: '#3A414A', strap: '#C93B4B', trim: '#EEF5FB', brass: '#FF9E2C' }
    };
    const pal = PALETTES[rarity];

    const L = strictLayout({
        S,
        stickR: 0.038 * S,
        stickH: 0.22 * S,
        fuseL: 0.08 * S,
        fuseR: 0.004 * S,
        sparkSize: 0.018 * S
    });

    // PBR Materials (Unified G2 Vinyl/Chibi Spread >= 0.20)
    const matStick = makeMat('mat_dyn_stick', 'primary_surface', { color: pal.wrap, roughness: 0.52, metalness: 0.05, surfaceFinish: 'satin' });
    const matStrap = makeMat('mat_dyn_strap', 'secondary_trim', { color: pal.strap, roughness: 0.76, metalness: 0.0, microKind: 'leather' });
    const matFuse = makeMat('mat_dyn_fuse', 'organic_skin', { color: '#E2C285', roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matTrim = makeMat('mat_dyn_trim', 'cloth_accent', { color: pal.trim, roughness: 0.60, metalness: 0.0 });
    const matSpark = makeMat('mat_dyn_spark', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.15, metalness: 0.1,
        emissive: '#FF3B6B', emissiveIntensity: hasGlowVFX ? 1.80 : 0.40,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.40,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        if (matByName.mat_dyn_stick) matByName.mat_dyn_stick.color.set(p.wrap);
        if (matByName.mat_dyn_strap) matByName.mat_dyn_strap.color.set(p.strap);
        if (matByName.mat_dyn_trim) matByName.mat_dyn_trim.color.set(p.trim);
        if (matByName.mat_dyn_spark) {
            const glow = applied.hasGlowVFX ? 1.80 : 0.40;
            setDayEmissive(matByName.mat_dyn_spark, '#FF9E2C', 0.40);
            setNightEmissive(matByName.mat_dyn_spark, '#FF3B6B', glow);
        }
    });

    // 1. Build the Dynamite Sticks (Primary Massing)
    const stickGroup = K.makeGroup('stick_cluster');
    animGroup.add(stickGroup);

    // Compute Circle Packing Positions for stickCount (3, 5, or 7)
    const offsets = [];
    if (stickCount === 3) {
        // Triangular pattern
        const dist = L.stickR * 1.85;
        offsets.push([0, dist * 0.577]);
        offsets.push([-dist * 0.5, -dist * 0.288]);
        offsets.push([dist * 0.5, -dist * 0.288]);
    } else if (stickCount === 5) {
        // 4 on corners, 1 center
        const dist = L.stickR * 1.85;
        offsets.push([0, 0]);
        offsets.push([-dist * 0.707, dist * 0.707]);
        offsets.push([dist * 0.707, dist * 0.707]);
        offsets.push([-dist * 0.707, -dist * 0.707]);
        offsets.push([dist * 0.707, -dist * 0.707]);
    } else {
        // Hexagonal cluster (6 surrounding 1 center)
        offsets.push([0, 0]);
        const dist = L.stickR * 1.88;
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3;
            offsets.push([Math.cos(angle) * dist, Math.sin(angle) * dist]);
        }
    }

    // Geometry templates
    const capBevelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.stickR * 0.86, 0],
        [L.stickR, 0.008 * S],
        [L.stickR, L.stickH - 0.008 * S],
        [L.stickR * 0.86, L.stickH],
        [0, L.stickH]
    ], 16));

    const innerRimGeo = makeLatheProfile([
        [L.stickR * 0.78, L.stickH - 0.002 * S],
        [L.stickR * 0.88, L.stickH],
        [L.stickR * 0.88, L.stickH + 0.006 * S],
        [L.stickR * 0.72, L.stickH + 0.006 * S],
        [L.stickR * 0.72, L.stickH]
    ], 12);

    offsets.forEach(([ox, oz], idx) => {
        const singleStick = K.makeGroup(`dynamite_stick_${idx + 1}`);
        singleStick.position.set(ox, 0, oz);
        stickGroup.add(singleStick);

        // Core stick cylinder mesh
        const stickMesh = makeMesh(`stick_body_${idx + 1}`, capBevelGeo, matStick);
        singleStick.add(markNamedPart(stickMesh));

        // Clay inner paper rim on top
        const rimMesh = makeMesh(`stick_rim_${idx + 1}`, innerRimGeo, matTrim);
        singleStick.add(rimMesh);

        // 2. Fuses (Procedural Spines)
        const fusePoints = [];
        const fuseH = L.stickH;
        const actualFuseL = L.fuseL * (1.0 - fuseBurnProgress);

        // Generate curved path for dynamic fuses flaring outward
        const segs = 6;
        const flareDist = 0.035 * S + (idx * 0.015 * S);
        const ang = (idx * Math.PI * 2) / stickCount;

        for (let k = 0; k <= segs; k++) {
            const t = k / segs;
            const py = fuseH + t * actualFuseL;
            const px = Math.cos(ang) * (t * t * flareDist);
            const pz = Math.sin(ang) * (t * t * flareDist);
            fusePoints.push([px, py, pz]);
        }

        const fuseGeo = makeTaperedTube(fusePoints, L.fuseR, 8, 5, { profile: 'round' });
        const fuseMesh = makeMesh(`stick_fuse_${idx + 1}`, fuseGeo, matFuse);
        singleStick.add(markNamedPart(fuseMesh));
        fuseGeo.dispose();

        // 3. Lit Spark/Emissive Core at Tip of Fuses
        if (actualFuseL > 0.005 * S) {
            const tipPos = fusePoints[fusePoints.length - 1];
            const sparkGeo = new THREE.SphereGeometry(L.sparkSize * (0.8 + Math.sin(idx * 2) * 0.2), 8, 6);
            const sparkMesh = makeMesh(`fuse_spark_${idx + 1}`, sparkGeo, matSpark, false);
            sparkMesh.position.set(tipPos[0], tipPos[1], tipPos[2]);
            singleStick.add(sparkMesh);
            sparkGeo.dispose();
        }
    });

    capBevelGeo.dispose();
    innerRimGeo.dispose();

    // 4. Heavy Bindings/Straps (Secondary Massing - Conformed Bands)
    // Wrap around the bounding capsule of the bundle layout
    const maxOffsetRadius = Math.max(...offsets.map(([x, z]) => Math.sqrt(x*x + z*z))) + L.stickR;
    const bandOuterR = maxOffsetRadius + 0.004 * S;

    const strapYPos = [L.stickH * 0.22, L.stickH * 0.78];
    strapYPos.forEach((sy, sIdx) => {
        // High-level declarative layout wrap for round bundles
        const strapGeo = wrapRibbonOnSurface((y) => bandOuterR, sy - 0.012 * S, sy + 0.012 * S, {
            turns: 1.0,
            samples: 24,
            thickness: 0.005 * S,
            width: 0.024 * S,
            embed: 0.0,
            profile: 'strap'
        });
        const strapMesh = makeMesh(`bundle_leather_strap_${sIdx + 1}`, strapGeo, matStrap);
        animGroup.add(strapMesh);
        strapGeo.dispose();

        // Strap Buckle or Metallic Lock Clasp on the strap
        const buckleGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const buckleMesh = makeMesh(`strap_buckle_${sIdx + 1}`, buckleGeo, matTrim);
        buckleMesh.position.set(bandOuterR + 0.002 * S, sy, 0);
        buckleMesh.rotation.y = Math.PI * 0.5;
        animGroup.add(buckleMesh);
        buckleGeo.dispose();
    });

    // 5. Central Grab Socket & Physical Colliders
    addSocket('pickup_center', animGroup, [0, L.stickH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_dynamite_bundle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}