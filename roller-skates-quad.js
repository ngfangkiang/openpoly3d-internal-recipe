// Asset: roller_skates_quad | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Description: A pair of high-fidelity, retro-stylized quad roller skates.
// Designed with a double-walled boot structure, quad-wheel configuration, metal trucks,
// toe stop, and conformed laces. Satisfies OpenPoly3D v1.0 layout, PBR, and clearance contracts.

export const meta = {
    id: 'roller_skates_quad',
    name: 'Retro Quad Roller Skates',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_feet', 'rolling_wheels'],
    sceneTags: ['wearable', 'feet', 'retro', 'sports', 'cosmetic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_retro', options: ['neon_retro', 'pastel_glaze', 'midnight_derby'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        bootHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasPomPoms: { type: 'boolean', group: 'structure', default: true },
        hasToeGuards: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retro Neon Pop', values: { colorway: 'neon_retro', fitClearance: 1.0, bootHeight: 1.0, hasPomPoms: true, hasToeGuards: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Speedster', values: { colorway: 'midnight_derby', fitClearance: 0.9, bootHeight: 0.85, hasPomPoms: false, hasToeGuards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Derby King', values: { colorway: 'neon_retro', fitClearance: 1.1, bootHeight: 1.2, hasPomPoms: true, hasToeGuards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glow Roller Night', values: { colorway: 'pastel_glaze', fitClearance: 1.0, bootHeight: 1.0, hasPomPoms: true, hasToeGuards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Derby Rebel Shell', values: { colorway: 'midnight_derby', fitClearance: 1.0, bootHeight: 1.1, hasPomPoms: false, hasToeGuards: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['neon_retro_helmet', 'derby_kneepads', 'glow_disco_floor_hex', 'retro_boombox_loot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeLatheProfile,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parameter parsing & initialization
    const colorway = pick(options.colorway, ['neon_retro', 'pastel_glaze', 'midnight_derby'], 'neon_retro');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const bootHeightMultiplier = clamp(options.bootHeight, 0.85, 1.2, 1.0);
    const hasPomPoms = options.hasPomPoms !== undefined ? Boolean(options.hasPomPoms) : true;
    const hasToeGuards = Boolean(options.hasToeGuards);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, fitClearance, bootHeight: bootHeightMultiplier, hasPomPoms, hasToeGuards, nightMode, scale: S });

    // 2. Palette Configuration
    const PALETTES = {
        neon_retro: {
            bootMain: '#E2C285', // Soft retro yellow/cream
            trim: '#C93B4B',     // Vibrant cherry red
            hardware: '#D4A24C', // Polished gold metal
            wheels: '#00E5FF',   // Neon cyan wheels
            lace: '#EEF5FB',     // Clean white laces
            accent: '#FF3B6B'    // Magic hot pink core details
        },
        pastel_glaze: {
            bootMain: '#FFF6E5', // Warm milk glass cream
            trim: '#FF8A80',     // Pastel peach-pink
            hardware: '#B8C4D0', // Brushed steel
            wheels: '#FF9E2C',   // Creamy pastel orange
            lace: '#EEF5FB',     // Snow white laces
            accent: '#00E5FF'    // Minty teal
        },
        midnight_derby: {
            bootMain: '#2E333B', // Deep asphalt dark gray
            trim: '#FF3B6B',     // Neon glow pink
            hardware: '#525964', // Gunmetal dark iron
            wheels: '#2F6FD6',   // Deep electric royal blue
            lace: '#3A414A',     // Charcoal black laces
            accent: '#FF9E2C'    // Volcanic amber accent
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_retro;

    // 3. Layout Solver and Role profile
    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier: 1, buildWidth: roleProfile.hostBuildWidth, fitClearance });

    const L = strictLayout({
        S,
        // Proportions for a single skate. Skates are built as an adjacent mirrored/coordinated pair.
        skateWidth: 0.13 * S,
        skateLength: 0.28 * S,
        bootH: 0.20 * S * bootHeightMultiplier,
        soleH: 0.024 * S,
        wheelRadius: 0.038 * S,
        wheelWidth: 0.032 * S,
        trackWidth: 0.09 * S,
        baseY: 0.08 * S // height of baseplate above floor
    });

    // 4. Material definition
    const matBoot = makeMat('mat_skate_boot', 'primary_surface', { color: pal.bootMain, roughness: 0.45, metalness: 0.05, microKind: 'leather' });
    const matTrim = makeMat('mat_skate_trim', 'cloth_accent', { color: pal.trim, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matHardware = makeMat('mat_skate_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matWheels = makeMat('mat_skate_wheels', 'secondary_trim', { color: pal.wheels, roughness: 0.32, metalness: 0.15, microKind: 'rubber' });
    const matLaces = makeMat('mat_skate_laces', 'cloth_accent', { color: pal.lace, roughness: 0.85, metalness: 0.02, microKind: 'cloth' });
    const matAccent = makeMat('mat_skate_accent', 'emissive_core', {
        color: pal.accent, roughness: 0.15, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.5 : 0.1,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.1, nightEmissive: pal.accent, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    // Style update mapping
    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_retro;
        if (matByName.mat_skate_boot) matByName.mat_skate_boot.color.set(p.bootMain);
        if (matByName.mat_skate_trim) matByName.mat_skate_trim.color.set(p.trim);
        if (matByName.mat_skate_hardware) matByName.mat_skate_hardware.color.set(p.hardware);
        if (matByName.mat_skate_wheels) matByName.mat_skate_wheels.color.set(p.wheels);
        if (matByName.mat_skate_laces) matByName.mat_skate_laces.color.set(p.lace);
        if (matByName.mat_skate_accent) {
            matByName.mat_skate_accent.color.set(p.accent);
            setDayEmissive(matByName.mat_skate_accent, p.accent, 0.1);
            setNightEmissive(matByName.mat_skate_accent, p.accent, 1.5);
        }
    });

    // 5. Build Rig Hierarchy & Geometry
    // We place both left and right skates symmetrically mapped from root_pivot.
    // The anchor pivot is located at [0, 0, 0] to match 'attach-point' spec.
    const rootPivot = markNamedPart(makeBonePivot('skate_root_pivot', animGroup, [0, 0, 0], {
        role: 'equipment_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z']
    }));

    // Generate Left & Right Skates
    const sideOffsets = [-0.09 * S, 0.09 * S]; // Centered placement of the foot pockets
    const sides = ['l', 'r'];

    for (let i = 0; i < 2; i++) {
        const side = sides[i];
        const sgn = i === 0 ? -1 : 1;
        const oX = sideOffsets[i];

        // An offset group for each skate allows clean rotation/motion alignment
        const skateGroup = makeOffsetGroup(rootPivot, `skate_offset_${side}`, { pos: [oX, 0, 0] });

        // A. Hinge Axle Pivots (For rotating wheels)
        const frontAxlePivot = makeBonePivot(`front_axle_pivot_${side}`, skateGroup, [0, L.wheelRadius, L.skateLength * 0.28], {
            role: 'wheel_mechanism', kind: 'skinned_bone', axes: ['x'],
            idleMotion: { spinRpm: 120, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        });
        const rearAxlePivot = makeBonePivot(`rear_axle_pivot_${side}`, skateGroup, [0, L.wheelRadius, -L.skateLength * 0.28], {
            role: 'wheel_mechanism', kind: 'skinned_bone', axes: ['x'],
            idleMotion: { spinRpm: 120, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        });

        // B. Sculpt wheels with radial AO integration
        const wheelGeo = makeLatheProfile([
            [0, -L.wheelWidth * 0.5],
            [L.wheelRadius * 0.5, -L.wheelWidth * 0.5],
            [L.wheelRadius, -L.wheelWidth * 0.42],
            [L.wheelRadius, L.wheelWidth * 0.42],
            [L.wheelRadius * 0.5, L.wheelWidth * 0.5],
            [0, L.wheelWidth * 0.5],
            [0, -L.wheelWidth * 0.5]
        ], 16, null, 24);
        K.applyStylizedAO(wheelGeo, 0.65, 1.0, true, 'radial_x');

        const rimGeo = makeLatheProfile([
            [0, -L.wheelWidth * 0.4],
            [L.wheelRadius * 0.4, -L.wheelWidth * 0.4],
            [L.wheelRadius * 0.42, L.wheelWidth * 0.4],
            [0, L.wheelWidth * 0.4]
        ], 12);

        // Position wheels on the axles (Left & Right wheel on each front/rear axle)
        const wheelWidthHalf = L.trackWidth * 0.5;
        for (const wSide of [-1, 1]) {
            const sideSgn = wSide === -1 ? 'l' : 'r';
            
            // Front Wheels
            const fWheelMesh = makeMesh(`wheel_front_${sideSgn}_${side}`, wheelGeo, matWheels);
            fWheelMesh.position.set(wSide * wheelWidthHalf, 0, 0);
            fWheelMesh.rotation.y = Math.PI * 0.5;
            frontAxlePivot.add(fWheelMesh);

            const fRimMesh = makeMesh(`rim_front_${sideSgn}_${side}`, rimGeo, matHardware);
            fRimMesh.position.copy(fWheelMesh.position);
            fRimMesh.rotation.y = Math.PI * 0.5;
            frontAxlePivot.add(fRimMesh);

            // Rear Wheels
            const rWheelMesh = makeMesh(`wheel_rear_${sideSgn}_${side}`, wheelGeo, matWheels);
            rWheelMesh.position.set(wSide * wheelWidthHalf, 0, 0);
            rWheelMesh.rotation.y = Math.PI * 0.5;
            rearAxlePivot.add(rWheelMesh);

            const rRimMesh = makeMesh(`rim_rear_${sideSgn}_${side}`, rimGeo, matHardware);
            rRimMesh.position.copy(rWheelMesh.position);
            rRimMesh.rotation.y = Math.PI * 0.5;
            rearAxlePivot.add(rRimMesh);
        }

        // C. Structural Baseplate / Nylon Fiber Frame
        const baseplateGeo = makeRoundedBox(L.skateWidth * 0.72, L.soleH * 1.5, L.skateLength * 0.88, 0.012 * S, 2, 2.5);
        const baseplateMesh = makeMesh(`baseplate_${side}`, baseplateGeo, matHardware);
        baseplateMesh.position.set(0, L.baseY - L.soleH * 0.5, 0);
        skateGroup.add(baseplateMesh);

        // Toe Stop (Placed in front of the front wheels)
        const toeStopGeo = makeLatheProfile([
            [0, 0],
            [0.02 * S, 0],
            [0.024 * S, -0.018 * S],
            [0.014 * S, -0.028 * S],
            [0, -0.03 * S],
            [0, 0]
        ], 12);
        const toeStopMesh = makeMesh(`toestop_${side}`, toeStopGeo, matWheels);
        toeStopMesh.position.set(0, L.baseY - 0.01 * S, L.skateLength * 0.44);
        skateGroup.add(toeStopMesh);

        // D. Boot Shell (Upper body)
        // Built on top of the sole, contoured boot shape with tapered geometry
        const bootY = L.baseY + L.soleH;
        const bootLength = L.skateLength * 0.95;
        const bootWidth = L.skateWidth * 0.88;

        const bootShellGeo = makeRoundedBox(bootWidth, L.bootH, bootLength, 0.022 * S, 3, {
            smoothness: 2.5,
            taper: 0.85, // sleek taper towards top cuff
            taperAnchor: 'bottom'
        });
        K.applyStylizedAO(bootShellGeo, 0.5, 1.0, true, 'y');
        
        const bootMesh = makeMesh(`boot_shell_${side}`, bootShellGeo, matBoot);
        bootMesh.position.set(0, bootY + L.bootH * 0.5, -0.01 * S);
        skateGroup.add(bootMesh);

        // Boot Collar (Vibrant trim wrap-around at the cuff)
        const collarGeo = makeRoundedBox(bootWidth * 1.04, L.bootH * 0.22, bootLength * 1.04, 0.014 * S, 2, 2.5);
        const collarMesh = makeMesh(`boot_collar_${side}`, collarGeo, matTrim);
        collarMesh.position.set(0, bootY + L.bootH - L.bootH * 0.08, -0.012 * S);
        skateGroup.add(collarMesh);

        // E. Lacing & Retro Accents
        // Rendered as overlapping structural bands on the instep
        const lacesPath = [
            [-0.014 * S, bootY + L.bootH * 0.52, L.skateLength * 0.24],
            [0.014 * S, bootY + L.bootH * 0.48, L.skateLength * 0.18],
            [-0.014 * S, bootY + L.bootH * 0.44, L.skateLength * 0.12],
            [0.014 * S, bootY + L.bootH * 0.40, L.skateLength * 0.06],
            [-0.014 * S, bootY + L.bootH * 0.36, L.skateLength * 0.0],
            [0.014 * S, bootY + L.bootH * 0.32, -L.skateLength * 0.06]
        ];
        
        const lacesGeo = makeTaperedTube(lacesPath, 0.006 * S, 8, 4, { profile: 'strap', aspect: 1.8 });
        const lacesMesh = makeMesh(`laces_${side}`, lacesGeo, matLaces);
        skateGroup.add(lacesMesh);

        // Heel Loop (Accent strap at the rear)
        const heelLoopPath = [
            [0, bootY + L.bootH * 0.72, -L.skateLength * 0.46],
            [0, bootY + L.bootH * 0.62, -L.skateLength * 0.50],
            [0, bootY + L.bootH * 0.52, -L.skateLength * 0.46]
        ];
        const heelLoopGeo = makeTaperedTube(heelLoopPath, [0.008 * S, 0.005 * S], 8, 4, { profile: 'strap', aspect: 2.2 });
        const heelLoopMesh = makeMesh(`heelloop_${side}`, heelLoopGeo, matTrim);
        skateGroup.add(heelLoopMesh);

        // F. Structure Elements (PomPoms & Toe Guards)
        if (hasPomPoms) {
            const pomPomGeo = makeFaceted(new THREE.DodecahedronGeometry(0.028 * S, 1));
            const pomPomMesh = makeMesh(`pompom_${side}`, pomPomGeo, matTrim);
            // Placed near the throat of the skate laces
            pomPomMesh.position.set(0, bootY + L.bootH * 0.6, L.skateLength * 0.14);
            skateGroup.add(pomPomMesh);
        }

        if (hasToeGuards) {
            const guardGeo = makeRoundedBox(bootWidth * 1.05, L.bootH * 0.25, L.skateLength * 0.28, 0.01 * S, 2, 2.5);
            const guardMesh = makeMesh(`toeguard_${side}`, guardGeo, matAccent);
            guardMesh.position.set(0, bootY + L.bootH * 0.12, L.skateLength * 0.34);
            skateGroup.add(guardMesh);
        }

        // Skate Frame Accent panel
        const sidePanelGeo = makeRoundedBox(0.01 * S, L.soleH * 2.5, L.skateLength * 0.5, 0.004 * S, 2, 2.5);
        const sidePanelMesh = makeMesh(`accent_panel_${side}`, sidePanelGeo, matAccent);
        sidePanelMesh.position.set(0, L.baseY - L.soleH * 0.2, 0);
        skateGroup.add(sidePanelMesh);

        // G. Local Colliders
        addCollider({
            name: `col_skate_${side}`, type: 'box', parentNode: skateGroup,
            center: [0, L.baseY + L.bootH * 0.5, 0],
            halfExtents: [L.skateWidth * 0.65, L.bootH * 0.72, L.skateLength * 0.55],
            layer: 'equipment'
        });
    }

    // 6. Sockets & finalization
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' }); // standard attach socket fallback
    addCollider({ name: 'col_skate_root', type: 'box', parentNode: rootPivot, center: [0, L.baseY, 0], halfExtents: [0.20 * S, 0.08 * S, 0.18 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            skateSpan: Number((L.skateWidth * 2).toFixed(4)),
            skateLength: Number(L.skateLength.toFixed(4)),
            wheelRadius: Number(L.wheelRadius.toFixed(4)),
            trackWidth: Number(L.trackWidth.toFixed(4)),
            bootHeight: Number(L.bootH.toFixed(4))
        }
    });
}