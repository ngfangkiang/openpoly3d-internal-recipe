// Asset: ice_skates_pair | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'ice_skates_pair',
    name: 'Ice Skates Pair',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_shoe'],
    sceneTags: ['skates', 'ice', 'winter', 'sports', 'boots', 'chibi', 'vinyl_chibi', 'holiday'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_white', options: ['classic_white', 'retro_red', 'mint_glaze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeExtension: { type: 'number', group: 'proportion', default: 0.12, min: 0.06, max: 0.18, step: 0.03 },
        hasFluffyCuff: { type: 'boolean', group: 'structure', default: true },
        glowBlades: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Figure Skates White', values: { colorway: 'classic_white', accentColor: '', bladeExtension: 0.12, hasFluffyCuff: true, glowBlades: false, scale: 1.0 } },
        compact_min: { label: 'Speed Skates Red', values: { colorway: 'retro_red', accentColor: '', bladeExtension: 0.06, hasFluffyCuff: false, glowBlades: false, scale: 0.85 } },
        grand_max: { label: 'Fantasy Glacier Skates', values: { colorway: 'mint_glaze', accentColor: '#00E5FF', bladeExtension: 0.18, hasFluffyCuff: true, glowBlades: true, scale: 1.20 } },
        night_or_state: { label: 'Neon Ice Runner', values: { colorway: 'classic_white', accentColor: '#FF3B6B', bladeExtension: 0.12, hasFluffyCuff: false, glowBlades: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Leather Skates', values: { colorway: 'retro_red', accentColor: '#D4A24C', bladeExtension: 0.15, hasFluffyCuff: true, glowBlades: false, scale: 1.0 } }
    },
    relatedAssets: ['polar_bear_beanie', 'hockey_stick_puck', 'retro_ski_goggles', 'glacier_core_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parse knobs and register options
    const colorway = pick(options.colorway, ['classic_white', 'retro_red', 'mint_glaze'], 'classic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeExtension = clamp(options.bladeExtension, 0.06, 0.18, 0.12);
    const hasFluffyCuff = options.hasFluffyCuff !== undefined ? Boolean(options.hasFluffyCuff) : true;
    const glowBlades = Boolean(options.glowBlades);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeExtension, hasFluffyCuff, glowBlades, scale: S });

    // 2. Define palettes & materials
    const PALETTES = {
        classic_white: { boot: '#EEF5FB', trim: '#C93B4B', metal: '#B8C4D0', lace: '#FFF6E5' },
        retro_red: { boot: '#C93B4B', trim: '#5A3A22', metal: '#3A414A', lace: '#EEF5FB' },
        mint_glaze: { boot: '#8FD3F4', trim: '#EEF5FB', metal: '#D4A24C', lace: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_white;
    const bladeGlowHex = resolveHex(accentColor, '#00E5FF');

    const matBoot = makeMat('mat_skate_boot', 'primary_surface', { color: pal.boot, roughness: 0.55, metalness: 0.05, microKind: 'leather' });
    const matTrim = makeMat('mat_skate_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.02 });
    const matMetal = makeMat('mat_skate_blade', glowBlades ? 'emissive_core' : 'metal_hardware', {
        color: glowBlades ? bladeGlowHex : pal.metal,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        ...(glowBlades ? {
            emissive: bladeGlowHex,
            emissiveIntensity: 1.50,
            dayEmissive: bladeGlowHex,
            dayEmissiveIntensity: 0.40,
            nightEmissive: bladeGlowHex,
            nightEmissiveIntensity: 1.80,
            nightUseAccent: true
        } : {})
    });
    const matLaces = makeMat('mat_skate_laces', 'cloth_accent', { color: pal.lace, roughness: 0.82, metalness: 0.0 });
    const matFluff = makeMat('mat_skate_fluff', 'organic_skin', { color: '#FFF6E5', roughness: 0.90, metalness: 0.0, microKind: 'hide_wrinkle' });

    // 3. Register live style updater for the engine
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_white;
        const glowColor = rHex(applied.accentColor, '#00E5FF');
        if (matByName.mat_skate_boot) matByName.mat_skate_boot.color.set(p.boot);
        if (matByName.mat_skate_trim) matByName.mat_skate_trim.color.set(p.trim);
        if (matByName.mat_skate_laces) matByName.mat_skate_laces.color.set(p.lace);
        if (matByName.mat_skate_blade) {
            if (applied.glowBlades) {
                matByName.mat_skate_blade.color.set(glowColor);
                setDayEmissive(matByName.mat_skate_blade, glowColor, 0.40);
                setNightEmissive(matByName.mat_skate_blade, glowColor, 1.80);
            } else {
                matByName.mat_skate_blade.color.set(p.metal);
                if (matByName.mat_skate_blade.emissive) {
                    matByName.mat_skate_blade.emissive.setScalar(0);
                }
            }
        }
    });

    // 4. Set up dimensions and layouts
    const L = strictLayout({
        S,
        bootH: 0.22 * S,
        bootL: 0.24 * S,
        bootW: 0.09 * S,
        bladeH: 0.05 * S,
        bladeL: 0.28 * S,
        bladeThick: 0.008 * S
    });

    // Helper function to build a single skate at a local offset with custom tilt
    const createSkateMeshGroup = (sideName, posX, posZ, rotY, rotZ) => {
        const skateGroup = new THREE.Group();
        skateGroup.name = `skate_${sideName}`;

        // Sub-step: Build the Sole (Beveled Footbed)
        const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 1.05, 0.015 * S, L.bootL * 1.02, 0.005 * S, 1, 3));
        const soleMesh = makeMesh(`sole_${sideName}`, soleGeo, matTrim);
        soleMesh.position.set(0, 0.02 * S, 0.01 * S);
        skateGroup.add(soleMesh);
        soleGeo.dispose();

        // Sub-step: Build the Main Boot Shell
        const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW, L.bootH, L.bootL * 0.95, 0.02 * S, 1, 4));
        const bootMesh = makeMesh(`boot_shell_${sideName}`, bootGeo, matBoot);
        bootMesh.position.set(0, L.bootH * 0.5 + 0.02 * S, -0.01 * S);
        skateGroup.add(bootMesh);
        bootGeo.dispose();

        // Sub-step: Build Toe Cap
        const toeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 0.98, L.bootH * 0.45, L.bootL * 0.35, 0.015 * S, 1, 3));
        const toeMesh = makeMesh(`toe_cap_${sideName}`, toeGeo, matTrim);
        toeMesh.position.set(0, L.bootH * 0.22 + 0.02 * S, L.bootL * 0.32);
        skateGroup.add(toeMesh);
        toeGeo.dispose();

        // Sub-step: Build Fluffy Cuff
        if (hasFluffyCuff) {
            const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 1.12, 0.035 * S, L.bootW * 1.12, 0.008 * S, 1, 3));
            const cuffMesh = makeMesh(`cuff_${sideName}`, cuffGeo, matFluff);
            cuffMesh.position.set(0, L.bootH + 0.02 * S, -L.bootL * 0.12);
            skateGroup.add(cuffMesh);
            cuffGeo.dispose();
        }

        // Sub-step: Build Blade Holders
        const postFrontGeo = makeRoundedBox(0.012 * S, L.bladeH, 0.024 * S, 0.002 * S, 1, 2);
        const postFront = makeMesh(`blade_post_front_${sideName}`, postFrontGeo, matTrim);
        postFront.position.set(0, -L.bladeH * 0.5 + 0.02 * S, L.bootL * 0.3);
        skateGroup.add(postFront);
        postFrontGeo.dispose();

        const postRearGeo = makeRoundedBox(0.012 * S, L.bladeH, 0.024 * S, 0.002 * S, 1, 2);
        const postRear = makeMesh(`blade_post_rear_${sideName}`, postRearGeo, matTrim);
        postRear.position.set(0, -L.bladeH * 0.5 + 0.02 * S, -L.bootL * 0.3);
        skateGroup.add(postRear);
        postRearGeo.dispose();

        // Sub-step: Build the Steel Blade
        const effectiveBladeL = L.bladeL + bladeExtension;
        const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThick, 0.018 * S, effectiveBladeL, 0.001 * S, 1, 2));
        const bladeMesh = makeMesh(`blade_${sideName}`, bladeGeo, matMetal);
        bladeMesh.position.set(0, -L.bladeH + 0.01 * S, L.bootL * 0.05);
        skateGroup.add(bladeMesh);
        bladeGeo.dispose();

        // Sub-step: Add Stylized Laces (Chunky Cross-Straps)
        for (let i = 0; i < 3; i++) {
            const laceGeo = makeRoundedBox(L.bootW * 0.85, 0.01 * S, 0.018 * S, 0.002 * S, 1, 2);
            const lace = makeMesh(`lace_${sideName}_${i}`, laceGeo, matLaces);
            lace.position.set(0, L.bootH * (0.35 + i * 0.18) + 0.02 * S, L.bootL * (0.15 - i * 0.08));
            lace.rotation.x = 0.25;
            skateGroup.add(lace);
            laceGeo.dispose();
        }

        // Positioning the group
        skateGroup.position.set(posX, 0.04 * S, posZ);
        skateGroup.rotation.set(0, rotY, rotZ);

        return skateGroup;
    };

    // Construct the pair (placed stylistically: Left is upright, Right tilts and leans on it slightly)
    const skateLeft = createSkateMeshGroup('left', -0.06 * S, 0, -0.08, 0);
    const skateRight = createSkateMeshGroup('right', 0.06 * S, -0.02 * S, 0.18, -0.15);

    animGroup.add(skateLeft);
    animGroup.add(skateRight);

    // 5. Setup sockets and colliders
    addSocket('pickup_center', animGroup, [0, L.bootH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skate_left', type: 'box', parentNode: skateLeft, layer: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skate_right', type: 'box', parentNode: skateRight, layer: 'pickup' });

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